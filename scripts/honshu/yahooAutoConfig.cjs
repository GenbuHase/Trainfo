// Yahoo! 乗換案内 自動プローブ & config.cjs 生成エンジン
const fs = require('fs');
const path = require('path');

const PROBE_CACHE_DIR = path.resolve(__dirname, '../cache/yahoo_probe_honshu');

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function toHalf(s) {
  return (s || '').replace(/[Ａ-Ｚａ-ｚ０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));
}

function normalizeName(s) {
  return toHalf(s || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/〈[^〉]*〉/g, '')
    .replace(/ヶ/g, 'ケ')
    .replace(/ッ/g, 'ツ')
    .replace(/駅$/g, '')
    .replace(/\s+/g, '')
    .trim();
}

let lastReq = 0;
async function fetchHtmlCached(url, cacheKey, delayMs = 80, maxRetries = 4) {
  fs.mkdirSync(PROBE_CACHE_DIR, { recursive: true });
  const safe = cacheKey.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 140);
  const cacheFile = path.join(PROBE_CACHE_DIR, `${safe}.json`);
  if (fs.existsSync(cacheFile)) {
    try {
      return JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
    } catch {
      // キャッシュ破損時は再取得
    }
  }

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const wait = delayMs - (Date.now() - lastReq);
    if (wait > 0) await sleep(wait);
    lastReq = Date.now();

    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept-Language': 'ja,en-US;q=0.9,en;q=0.8',
        },
      });
      if (!res.ok) {
        if (res.status === 404) {
          fs.writeFileSync(cacheFile, JSON.stringify({ status: 404, nextData: null }), 'utf8');
          return { status: 404, nextData: null };
        }
        throw new Error(`HTTP ${res.status}`);
      }
      const html = await res.text();
      const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
      const nextData = m ? JSON.parse(m[1]) : null;
      const result = { status: res.status, nextData };
      fs.writeFileSync(cacheFile, JSON.stringify(result), 'utf8');
      return result;
    } catch (err) {
      if (attempt === maxRetries) {
        console.warn(`[YahooProbe] Failed ${url}: ${err.message}`);
        return { status: 0, nextData: null };
      }
      await sleep(800 * (attempt + 1));
    }
  }
  return { status: 0, nextData: null };
}

function getStationNameCandidates(name, aliases = []) {
  const cands = new Set([name, ...aliases]);
  // 括弧外し
  const stripped = name.replace(/\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();
  if (stripped) cands.add(stripped);
  // ヶ <-> ケ
  if (name.includes('ヶ')) cands.add(name.replace(/ヶ/g, 'ケ'));
  if (name.includes('ケ')) cands.add(name.replace(/ケ/g, 'ヶ'));
  return [...cands];
}

/**
 * 駅名検索結果から候補となる stationId 群を返す
 */
async function searchStationCandidates(stationName, aliases = [], delayMs = 80) {
  const results = [];
  const seen = new Set();
  for (const q of getStationNameCandidates(stationName, aliases)) {
    const url = `https://transit.yahoo.co.jp/timetable/search?q=${encodeURIComponent(q)}`;
    const data = await fetchHtmlCached(url, `srch_${Buffer.from(q).toString('hex')}`, delayMs);
    const pp = data?.nextData?.props?.pageProps;
    if (!pp) continue;

    // 直接駅ページにリダイレクトされた場合
    if (pp.directionDetail) {
      const ld = pp.lipFeature?.TransitSearchInfo?.Detail;
      const ysid = String(ld?.StationId || pp.directionDetail.stationId || pp.stationId || '');
      const coords = pp.lipFeature?.Geometry?.[0]?.Coordinates;
      const routes = pp.directionDetail.directionItem?.routeInfos || [];
      if (ysid && !seen.has(ysid)) {
        seen.add(ysid);
        results.push({
          ysid,
          name: pp.directionDetail.stationName || ld?.DisplayStationName || q,
          company: toHalf(ld?.CompanyName || ''),
          railName: toHalf(ld?.RailName || ''),
          lat: Array.isArray(coords) ? Number(coords[1]) : null,
          lng: Array.isArray(coords) ? Number(coords[0]) : null,
          railGroups: (ld?.StationInfo?.RailGroup || []).map((g) => ({
            railName: toHalf(g.RailName || ''),
            companyName: toHalf(ld?.CompanyName || ''),
          })),
          directRoutes: routes,
        });
      }
      continue;
    }

    const features = pp.stationFeatures || [];
    for (const f of features) {
      const d = f.TransitSearchInfo?.Detail;
      if (!d || !d.StationId) continue;
      const ysid = String(d.StationId);
      if (seen.has(ysid)) continue;
      seen.add(ysid);
      const coords = f.Geometry?.[0]?.Coordinates;
      const railGroups = (d.StationInfo?.RailGroup || []).map((g) => ({
        railName: toHalf(g.RailName || ''),
        companyName: toHalf(d.CompanyName || ''),
      }));
      results.push({
        ysid,
        name: d.DisplayStationName || f.Name || q,
        company: toHalf(d.CompanyName || ''),
        railName: toHalf(d.RailName || ''),
        lat: Array.isArray(coords) ? Number(coords[1]) : null,
        lng: Array.isArray(coords) ? Number(coords[0]) : null,
        railGroups,
      });
    }
    if (results.length > 0) break;
  }
  return results;
}

/**
 * 指定 stationId の路線・方面グループ一覧を取得
 */
async function getStationRoutes(ysid, delayMs = 80) {
  const url = `https://transit.yahoo.co.jp/timetable/${ysid}`;
  const data = await fetchHtmlCached(url, `st_${ysid}`, delayMs);
  const pp = data?.nextData?.props?.pageProps;
  const routes = pp?.directionDetail?.directionItem?.routeInfos || [];
  const stationName = pp?.directionDetail?.stationName || '';
  return { stationName, routes };
}

/**
 * Yahoo! 駅の routeInfos の中から対象路線にマッチするルートを取り出す
 */
function pickRouteInfo(routes, railKeywords, excludeKeywords = []) {
  if (!routes || routes.length === 0) return null;
  for (const kw of railKeywords) {
    const hkw = toHalf(kw);
    const found = routes.find((r) => {
      const rn = toHalf(r.railName || '');
      if (!rn.includes(hkw)) return false;
      if (excludeKeywords.some((ex) => rn.includes(toHalf(ex)))) return false;
      return true;
    });
    if (found) return found;
  }
  return null;
}

/**
 * 2点間距離(km)
 */
function distKm(lat1, lng1, lat2, lng2) {
  if (lat1 == null || lng1 == null || lat2 == null || lng2 == null) return Infinity;
  const dLat = (lat2 - lat1) * 111;
  const dLng = (lng2 - lng1) * 111 * Math.cos(((lat1 + lat2) / 2) * Math.PI / 180);
  return Math.hypot(dLat, dLng);
}

/**
 * 路線スペックに基づき全駅の Yahoo! ID と inGroupId / outGroupId を自動解決する
 *
 * spec: {
 *   lineId, name, stations: [{ id, name, lat, lng, yahooName? }],
 *   yahoo: {
 *     railKeywords: string[],
 *     excludeKeywords?: string[],
 *     companyKeywords?: string[],
 *     inboundKeywords?: string[],  // 方面名(destination)に含まれる文字列で上り判定
 *     outboundKeywords?: string[], // 方面名に含まれる文字列で下り判定
 *     stationNameAliases?: Record<string, string>,
 *     skipEndpoints?: { firstIn?: boolean, lastOut?: boolean },
 *     fixedStationIds?: Record<string, string>, // 駅名 -> ysid 手動上書き
 *     fixedGroups?: { in?: string, out?: string },
 *   }
 * }
 */
async function probeLineYahooConfig(spec) {
  const { stations, yahoo = {} } = spec;
  const railKeywords = yahoo.railKeywords || [spec.shortName || spec.name];
  const excludeKeywords = yahoo.excludeKeywords || [];
  const companyKeywords = yahoo.companyKeywords || [];
  const inboundKeywords = yahoo.inboundKeywords || [];
  const outboundKeywords = yahoo.outboundKeywords || [];
  const skipFirstIn = yahoo.skipEndpoints?.firstIn !== false;
  const skipLastOut = yahoo.skipEndpoints?.lastOut !== false;
  const delayMs = yahoo.delayMs || 70;

  const resolvedStations = [];
  const groupVotesIn = new Map();
  const groupVotesOut = new Map();

  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    const aliases = [];
    if (yahoo.stationNameAliases) {
      for (const [yk, sn] of Object.entries(yahoo.stationNameAliases)) {
        if (sn === st.name) aliases.push(yk);
      }
    }
    if (st.yahooName) aliases.unshift(st.yahooName);

    let ysid = yahoo.fixedStationIds?.[st.name] || yahoo.fixedStationIds?.[st.id] || null;
    let routeInfo = null;

    if (ysid) {
      const info = await getStationRoutes(ysid, delayMs);
      routeInfo = pickRouteInfo(info.routes, railKeywords, excludeKeywords);
    } else {
      const candidates = await searchStationCandidates(st.name, aliases, delayMs);
      // 距離と事業者・路線名でスコアリング
      const scored = candidates.map((c) => {
        let score = 0;
        const d = distKm(st.lat, st.lng, c.lat, c.lng);
        if (d < 0.8) score += 200;
        else if (d < 2.5) score += 120;
        else if (d < 10) score += 50;
        else if (d < 40) score -= 50;
        else if (Number.isFinite(d)) score -= 200;

        const normTarget = normalizeName(st.name);
        const normCand = normalizeName(c.name);
        if (normCand === normTarget) score += 80;
        else if (normCand.includes(normTarget) || normTarget.includes(normCand)) score += 30;

        for (const rkw of railKeywords) {
          if (c.railGroups.some((g) => g.railName.includes(rkw))) {
            score += 100;
            break;
          }
          if ((c.railName || '').includes(rkw)) score += 80;
        }
        for (const ckw of companyKeywords) {
          if (c.company.includes(ckw) || c.railGroups.some((g) => g.companyName.includes(ckw))) {
            score += 40;
            break;
          }
        }
        return { c, score, d };
      });
      scored.sort((a, b) => b.score - a.score);

      // 上位最大3候補の routeInfos を実際に検査
      for (const item of scored.slice(0, 3)) {
        if (item.d > 25 && item.score < 50) continue;
        const routes = item.c.directRoutes || (await getStationRoutes(item.c.ysid, delayMs)).routes;
        const picked = pickRouteInfo(routes, railKeywords, excludeKeywords);
        if (picked) {
          ysid = item.c.ysid;
          routeInfo = picked;
          break;
        }
      }
      // 見つからなかった場合でも1位が近傍なら駅IDだけ保持
      if (!ysid && scored.length > 0 && scored[0].d < 3) {
        ysid = scored[0].c.ysid;
      }
    }

    const dirs = routeInfo?.railGroup || routeInfo?.directions || [];
    resolvedStations.push({
      id: st.id,
      name: st.name,
      yahooStationId: ysid,
      dirs: dirs.map((d) => ({
        groupId: String(d.groupId),
        direction: d.direction || '',
        destination: d.destination || d.direction || '',
      })),
    });

    // 方面投票（キーワード優先）
    if (dirs.length === 2) {
      for (const d of dirs) {
        const label = `${d.direction} ${d.destination}`;
        const gid = String(d.groupId);
        if (inboundKeywords.some((k) => label.includes(k))) {
          groupVotesIn.set(gid, (groupVotesIn.get(gid) || 0) + 1);
        }
        if (outboundKeywords.some((k) => label.includes(k))) {
          groupVotesOut.set(gid, (groupVotesOut.get(gid) || 0) + 1);
        }
      }
    } else if (dirs.length === 1) {
      const d = dirs[0];
      const gid = String(d.groupId);
      const label = `${d.direction} ${d.destination}`;
      // 始点駅に1方向のみ存在すればそれは下り(outbound)、終点駅に1方向のみなら上り(inbound)
      if (i === 0) {
        groupVotesOut.set(gid, (groupVotesOut.get(gid) || 0) + 5);
      } else if (i === stations.length - 1) {
        groupVotesIn.set(gid, (groupVotesIn.get(gid) || 0) + 5);
      } else {
        if (inboundKeywords.some((k) => label.includes(k))) {
          groupVotesIn.set(gid, (groupVotesIn.get(gid) || 0) + 1);
        }
        if (outboundKeywords.some((k) => label.includes(k))) {
          groupVotesOut.set(gid, (groupVotesOut.get(gid) || 0) + 1);
        }
      }
    }
  }

  // 最頻グループIDを特定
  const pickTop = (map, excludeId = null) => {
    let bestId = null;
    let bestCnt = -1;
    for (const [id, cnt] of map.entries()) {
      if (excludeId && id === excludeId) continue;
      if (cnt > bestCnt) {
        bestCnt = cnt;
        bestId = id;
      }
    }
    return bestId;
  };

  let inGid = yahoo.fixedGroups?.in ?? pickTop(groupVotesIn);
  let outGid = yahoo.fixedGroups?.out ?? pickTop(groupVotesOut, inGid);

  // キーワード投票で片方または両方取れなかった場合、2方向駅で出現頻度の高い2つを割り当て
  if (!inGid || !outGid) {
    const allGids = new Map();
    for (const rs of resolvedStations) {
      for (const d of rs.dirs) {
        allGids.set(d.groupId, (allGids.get(d.groupId) || 0) + 1);
      }
    }
    const sortedGids = [...allGids.entries()].sort((a, b) => b[1] - a[1]).map((x) => x[0]);
    if (!inGid && !outGid && sortedGids.length >= 2) {
      // 始点駅にのみ存在する groupId を outbound、終点駅にのみ存在する groupId を inbound とする
      const firstGids = new Set(resolvedStations[0]?.dirs.map((d) => d.groupId) || []);
      const lastGids = new Set(resolvedStations[resolvedStations.length - 1]?.dirs.map((d) => d.groupId) || []);
      if (firstGids.size === 1) {
        outGid = [...firstGids][0];
        inGid = sortedGids.find((g) => g !== outGid) || null;
      } else if (lastGids.size === 1) {
        inGid = [...lastGids][0];
        outGid = sortedGids.find((g) => g !== inGid) || null;
      } else {
        outGid = sortedGids[0];
        inGid = sortedGids[1];
      }
    } else if (!inGid && outGid) {
      inGid = sortedGids.find((g) => g !== outGid) || null;
    } else if (inGid && !outGid) {
      outGid = sortedGids.find((g) => g !== inGid) || null;
    }
  }

  // 各駅の inGroupId / outGroupId を決定
  const finalStations = resolvedStations.map((rs, idx) => {
    const avail = new Set(rs.dirs.map((d) => d.groupId));
    let inGroupId = null;
    let outGroupId = null;

    if (inGid && avail.has(inGid)) inGroupId = inGid;
    if (outGid && avail.has(outGid)) outGroupId = outGid;

    // グループIDが駅ごとに変わる路線（例: 一部JR・環状・地下鉄・支線）へのフォールバック
    if (!inGroupId && !outGroupId && rs.dirs.length === 2) {
      const [d0, d1] = rs.dirs;
      const l0 = `${d0.direction} ${d0.destination}`;
      const l1 = `${d1.direction} ${d1.destination}`;
      if (inboundKeywords.some((k) => l0.includes(k)) && !inboundKeywords.some((k) => l1.includes(k))) {
        inGroupId = d0.groupId;
        outGroupId = d1.groupId;
      } else if (outboundKeywords.some((k) => l0.includes(k)) && !outboundKeywords.some((k) => l1.includes(k))) {
        outGroupId = d0.groupId;
        inGroupId = d1.groupId;
      }
    }
    if (!inGroupId && !outGroupId && rs.dirs.length === 1) {
      const d0 = rs.dirs[0];
      if (idx === 0) outGroupId = d0.groupId;
      else if (idx === resolvedStations.length - 1) inGroupId = d0.groupId;
    }

    if (idx === 0 && skipFirstIn && !yahoo.isCircular) inGroupId = null;
    if (idx === resolvedStations.length - 1 && skipLastOut && !yahoo.isCircular) outGroupId = null;

    // 駅個別override
    if (yahoo.stationGroupOverrides?.[rs.name]) {
      const ov = yahoo.stationGroupOverrides[rs.name];
      if (ov.inGroupId !== undefined) inGroupId = ov.inGroupId;
      if (ov.outGroupId !== undefined) outGroupId = ov.outGroupId;
    }

    return {
      id: rs.id,
      name: rs.name,
      yahooStationId: rs.yahooStationId,
      inGroupId,
      outGroupId,
    };
  });

  // config.cjs 出力
  const foundCount = finalStations.filter((s) => s.yahooStationId && (s.inGroupId || s.outGroupId)).length;
  const baseSectionSeconds = {};
  for (let i = 1; i < stations.length; i++) {
    const d = distKm(stations[i - 1].lat, stations[i - 1].lng, stations[i].lat, stations[i].lng);
    const speedKmh = spec.avgSpeedKmh || 45;
    baseSectionSeconds[i] = Number.isFinite(d) && d > 0 ? Math.max(45, Math.min(1800, Math.round((d / speedKmh) * 3600 + 25))) : 150;
  }

  const configObj = {
    lineId: spec.lineId,
    name: spec.name,
    stationsFilePath: `src/data/lines/${spec.lineId}/stations.ts`,
    outputPaths: {
      stationTimetables: `src/data/lines/${spec.lineId}/stationTimetables.json`,
      globalTimetable: `src/data/lines/${spec.lineId}/globalTimetable.json`,
    },
    stations: finalStations,
    stationNameAliases: yahoo.stationNameAliases || {},
    trainTypeMap: spec.trainTypeMap || {
      '普通': 'local',
      '各駅停車': 'local',
      '快速': 'rapid',
      '急行': 'express',
      '特急': 'limited_exp',
    },
    defaultTrainType: spec.defaultTrainType || 'local',
    defaultCars: spec.defaultCars || 2,
    baseSectionSeconds,
  };

  const configDir = path.resolve(__dirname, `../lines/${spec.lineId}`);
  fs.mkdirSync(configDir, { recursive: true });
  const configPath = path.join(configDir, 'config.cjs');
  const fileContent = `// ${spec.name} Yahoo! 路線情報スクレイパー設定（自動生成）\nmodule.exports = ${JSON.stringify(configObj, null, 2)};\n`;
  fs.writeFileSync(configPath, fileContent, 'utf8');

  return { lineId: spec.lineId, total: finalStations.length, found: foundCount, inGid, outGid, configPath, stations: finalStations };
}

module.exports = {
  probeLineYahooConfig,
  searchStationCandidates,
  getStationRoutes,
};
