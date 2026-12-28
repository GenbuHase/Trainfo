// 寝台特急サンライズ瀬戸・サンライズ出雲（5031M/5032M・4031M/4032M）全区間直通・併結ブリッジスクリプト
// 東京 〜 熱海 〜 浜松 〜 豊橋 〜 米原 〜 京都 〜 大阪 〜 姫路 〜 上郡 〜 岡山
//   ├ (瀬戸 5031M/5032M) 〜 茶屋町 〜 児島 〜 坂出 〜 高松
//   └ (出雲 4031M/4032M) 〜 倉敷 〜 備中高梁 〜 新見 〜 伯耆大山 〜 米子 〜 松江 〜 出雲市
// 既存の実データトリップを尊重しつつ、通過・欠落区間のトリップ生成および端部延長を行い、
// 全区間の直通リンク（prevTripId / throughTripId）と併結リンク（coupling）を冪等に構築する。
const fs = require('fs');
const path = require('path');
const {
  timeToSec,
  secToTime,
  safeReadJson,
  safeWriteJson,
  applySymmetricCoupling,
} = require('./common/timetableUtils.cjs');

const ROOT = process.cwd();

// Haversine距離（m）
function distMeters(a, b) {
  const R = 6371000;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

// stations.ts から駅リストを読み込む
function loadStations(lineId) {
  const p = path.join(ROOT, 'src/data/lines', lineId, 'stations.ts');
  const txt = fs.readFileSync(p, 'utf8');
  const stations = [];
  const blockRe = /\{[^{}]*"?id"?\s*:\s*['"]([^'"]+)['"][^{}]*\}/g;
  // より堅牢にブレース深度で各駅オブジェクトを抽出
  const eqIdx = txt.indexOf('= [');
  const arrStart = eqIdx !== -1 ? eqIdx + 2 : txt.indexOf('[');
  if (arrStart === -1) return stations;
  let depth = 0;
  let objStart = -1;
  for (let i = arrStart; i < txt.length; i++) {
    const ch = txt[i];
    if (ch === '{') {
      if (depth === 1) objStart = i;
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 1 && objStart !== -1) {
        const block = txt.slice(objStart, i + 1);
        const idM = block.match(/["']?id["']?\s*:\s*['"]([^'"]+)['"]/);
        const nameM = block.match(/["']?name["']?\s*:\s*['"]([^'"]+)['"]/);
        const latM = block.match(/["']?lat["']?\s*:\s*([0-9.-]+)/);
        const lngM = block.match(/["']?lng["']?\s*:\s*([0-9.-]+)/);
        if (idM && latM && lngM) {
          stations.push({
            id: idM[1],
            name: nameM ? nameM[1] : idM[1],
            lat: parseFloat(latM[1]),
            lng: parseFloat(lngM[1]),
          });
        }
        objStart = -1;
      }
    } else if (ch === '[') {
      if (depth === 0) depth = 1;
    } else if (ch === ']' && depth === 1) {
      break;
    }
  }
  return stations;
}

// 駅配列の [fromIdx..toIdx] 区間で距離比率による通過時刻配列を生成
// fromSec: fromIdx 発車秒, toSec: toIdx 到着秒
function buildInterpolatedStops(stations, fromId, toId, fromSec, toSec, opts = {}) {
  const fromIdx = stations.findIndex((s) => s.id === fromId);
  const toIdx = stations.findIndex((s) => s.id === toId);
  if (fromIdx === -1 || toIdx === -1) {
    throw new Error(`Station not found: ${fromId}(${fromIdx}) -> ${toId}(${toIdx})`);
  }
  const step = fromIdx <= toIdx ? 1 : -1;
  const seq = [];
  for (let i = fromIdx; i !== toIdx + step; i += step) {
    seq.push(stations[i]);
  }
  const cum = [0];
  for (let i = 1; i < seq.length; i++) {
    cum.push(cum[i - 1] + Math.max(distMeters(seq[i - 1], seq[i]), 100));
  }
  const totalDist = cum[cum.length - 1] || 1;
  // 04:00 運行日境界跨ぎ（例: 03:20 -> 04:12）で dt が負になる場合は +24時間補正
  let dt = toSec - fromSec;
  if (dt < 0) dt += 86400;
  return seq.map((st, idx) => {
    const tStr = secToTime(fromSec + dt * (cum[idx] / totalDist));
    const isFirst = idx === 0;
    const isLast = idx === seq.length - 1;
    const stop = {
      stationId: st.id,
      arrivalTime: isFirst && opts.firstArr ? opts.firstArr : tStr,
      departureTime: isLast && opts.lastDep ? opts.lastDep : tStr,
      isPassing: isFirst ? Boolean(opts.firstPassing) : isLast ? Boolean(opts.lastPassing) : true,
    };
    return stop;
  });
}

// 既存トリップの先頭または末尾に補間 stops を接続（重複境界駅は統合）
function prependStops(trip, addedStops) {
  const existingFirst = trip.stops[0];
  const merged = addedStops.slice(0, -1);
  if (existingFirst) {
    const boundary = addedStops[addedStops.length - 1];
    existingFirst.arrivalTime = boundary.arrivalTime;
    existingFirst.departureTime = existingFirst.departureTime || boundary.departureTime;
  }
  trip.stops = [...merged, ...trip.stops];
  trip.originStationId = trip.stops[0].stationId;
}

function appendStops(trip, addedStops) {
  const existingLast = trip.stops[trip.stops.length - 1];
  if (existingLast) {
    const boundary = addedStops[0];
    existingLast.departureTime = existingLast.departureTime || boundary.departureTime;
    existingLast.arrivalTime = existingLast.arrivalTime || boundary.arrivalTime;
  }
  trip.stops = [...trip.stops, ...addedStops.slice(1)];
  trip.destinationStationId = trip.stops[trip.stops.length - 1].stationId;
}

function makeTrip({
  tripId,
  lineId,
  trainId,
  trainNumber,
  trainName,
  direction,
  isHoliday,
  customOrigin,
  customDestination,
  cars,
  stops,
}) {
  return {
    tripId,
    lineId,
    trainId,
    trainNumber,
    trainType: 'limited_exp',
    trainName,
    direction,
    originStationId: stops[0].stationId,
    destinationStationId: stops[stops.length - 1].stationId,
    customOrigin,
    customDestination,
    cars,
    isHoliday,
    stops,
  };
}

function setCoupling(pri, sec, fromStationId, toStationId, priDest, secDest) {
  applySymmetricCoupling(pri, sec, {
    fromStationId,
    toStationId,
    primaryCars: 7,
    secondaryCars: 7,
    primaryDest: priDest,
    secondaryDest: secDest,
  });
}

function linkPair(prev, next) {
  if (!prev || !next) return;
  prev.throughTripId = next.tripId;
  prev.throughLineId = next.lineId;
  next.prevTripId = prev.tripId;
  next.prevLineId = prev.lineId;
  // 境界駅の時刻ギャップを秒単位で同期
  const prevLast = prev.stops[prev.stops.length - 1];
  const nextFirst = next.stops[0];
  if (prevLast && nextFirst) {
    const syncTime = prevLast.arrivalTime || prevLast.departureTime || nextFirst.departureTime;
    if (syncTime) {
      prevLast.departureTime = syncTime;
      nextFirst.arrivalTime = syncTime;
    }
  }
}

function upsertTrip(trips, trip) {
  const idx = trips.findIndex((t) => t.tripId === trip.tripId);
  if (idx !== -1) trips[idx] = trip;
  else trips.push(trip);
  return trip;
}

function bridgeSunriseExpress() {
  console.log('\n=== 🌙 寝台特急サンライズ瀬戸・出雲 全区間直通・併結ブリッジ ===');

  const lineIds = [
    'jr_tokaido',
    'jr_tokaido_atami_toyohashi',
    'jr_tokaido_toyohashi_maibara',
    'jr_biwako',
    'jr_kyoto',
    'jr_kobe',
    'jr_sanyo_himeji_kamigori',
    'jr_sanyo_kamigori_okayama',
    'jr_sanyo_okayama_itozaki',
    'jr_uno',
    'jr_seto_ohashi',
    'jr_hakubi',
    'jr_sanin_tottori_yonago',
    'jr_sanin_yonago_izumoshi',
  ];

  const data = {};
  const stations = {};
  for (const id of lineIds) {
    const fp = path.join(ROOT, 'src/data/lines', id, 'globalTimetable.json');
    if (!fs.existsSync(fp)) {
      console.warn(`  [SKIP] missing ${id}`);
      return;
    }
    data[id] = safeReadJson(fp, []);
    stations[id] = loadStations(id);
  }

  // 既存のブリッジ生成トリップ（_SR_ を含むもの）を一旦除去して冪等性を保証
  for (const id of lineIds) {
    data[id] = data[id].filter((t) => !t.tripId.includes('_SR_'));
  }

  // 下り（東京 -> 高松・出雲市）時刻アンカー
  // 既存: 東京21:26 -> 熱海22:55/22:57 -> 浜松00:53/00:54 ... (補間) ... 姫路05:25/05:26 -> 岡山06:27
  // 瀬戸: 岡山06:31 -> 茶屋町 -> 児島06:52/06:53 -> 坂出07:09/07:10 -> 高松07:27
  // 出雲: 岡山06:34 -> 倉敷06:46/06:47 -> 新見07:43/07:44 -> 伯耆大山 -> 米子09:05/09:08 -> 出雲市10:00
  const DN_HAMAMATSU_DEP = timeToSec('00:54:00');
  const DN_TOYOHASHI_PASS = timeToSec('01:25:00');
  const DN_MAIBARA_PASS = timeToSec('03:20:00');
  const DN_KYOTO_PASS = timeToSec('04:12:00');
  const DN_OSAKA_PASS = timeToSec('04:40:00');
  const DN_HIMEJI_ARR = timeToSec('05:25:00');
  const DN_HIMEJI_DEP = timeToSec('05:26:00');
  const DN_KAMIGORI_PASS = timeToSec('05:52:00');
  const DN_OKAYAMA_ARR = timeToSec('06:27:00');
  const DN_OKAYAMA_SETO_DEP = timeToSec('06:31:00');
  const DN_OKAYAMA_IZUMO_DEP = timeToSec('06:34:00');
  const DN_CHAYAMACHI_PASS = timeToSec('06:43:00');
  const DN_KOJIMA_ARR = timeToSec('06:52:00');
  const DN_KURASHIKI_ARR = timeToSec('06:46:00');
  const DN_NIIMI_DEP = timeToSec('07:44:00');
  const DN_HOKIDAISEN_PASS = timeToSec('08:59:00');
  const DN_YONAGO_ARR = timeToSec('09:05:00');

  // 上り（高松・出雲市 -> 東京）時刻アンカー
  // 瀬戸: 高松21:26 -> 坂出21:43/21:44 -> 児島22:00/22:01 -> 茶屋町 -> 岡山22:27
  // 出雲: 出雲市18:57 -> 米子19:52/19:54 -> 伯耆大山 -> 新見21:13/21:19 -> 倉敷22:13/22:14 -> 岡山22:31
  // 併結: 岡山22:34 -> 上郡 -> 姫路23:32/23:33 -> 三ノ宮00:10/00:11 -> 大阪00:31/00:33 -> 京都 -> 米原 -> 豊橋 -> 富士04:38/04:40 -> 熱海05:43/05:45 -> 東京07:08
  const UP_KOJIMA_DEP = timeToSec('22:01:00');
  const UP_CHAYAMACHI_PASS = timeToSec('22:12:00');
  const UP_OKAYAMA_SETO_ARR = timeToSec('22:27:00');
  const UP_YONAGO_DEP = timeToSec('19:54:00');
  const UP_HOKIDAISEN_PASS = timeToSec('20:00:00');
  const UP_NIIMI_ARR = timeToSec('21:13:00');
  const UP_OKAYAMA_DEP = timeToSec('22:34:00');
  const UP_KAMIGORI_PASS = timeToSec('23:06:00');
  const UP_HIMEJI_ARR = timeToSec('23:32:00');
  const UP_OSAKA_DEP = timeToSec('00:33:00');
  const UP_KYOTO_PASS = timeToSec('01:02:00');
  const UP_MAIBARA_PASS = timeToSec('01:55:00');
  const UP_TOYOHASHI_PASS = timeToSec('03:45:00');
  const UP_FUJI_ARR = timeToSec('04:38:00');

  for (const isHoliday of [false, true]) {
    const dk = isHoliday ? 'HD' : 'WD';

    // ========================================================
    // 下り（outbound）: 東京 -> 高松 / 出雲市
    // ========================================================
    const tTokaidoDn = data.jr_tokaido.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'outbound' && t.trainNumber === '5031M'
    );
    const tAtamiIzumoDn = data.jr_tokaido_atami_toyohashi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'outbound' && t.trainNumber === '5031M' && (t.trainName || '').includes('出雲')
    );
    const tAtamiSetoDn = data.jr_tokaido_atami_toyohashi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'outbound' && t.trainNumber === '5031M' && (t.trainName || '').includes('瀬戸')
    );
    const tSetoDn = data.jr_seto_ohashi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'outbound' && t.trainNumber === '5031M' && !t.customDestination
    ) || data.jr_seto_ohashi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'outbound' && t.trainNumber === '5031M' && t.tripId.endsWith('_37220')
    );
    const tHakubiDn = data.jr_hakubi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'outbound' && t.trainNumber === '4031M'
    );
    const tSaninDn = data.jr_sanin_yonago_izumoshi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'outbound' && t.trainNumber === '4031M'
    );

    if (tTokaidoDn && tAtamiIzumoDn && tAtamiSetoDn && tSetoDn && tHakubiDn && tSaninDn) {
      // jr_tokaido (東京 -> 熱海): 出雲・瀬戸を7両+7両で対称併結
      tTokaidoDn.trainName = 'サンライズ出雲';
      tTokaidoDn.cars = 7;
      tTokaidoDn.customOrigin = '東京';
      tTokaidoDn.customDestination = '出雲市';
      const tTokaidoSetoDn = upsertTrip(data.jr_tokaido, makeTrip({
        tripId: `${dk}_OUT_SR_jr_tokaido_seto`,
        lineId: 'jr_tokaido',
        trainId: '5031M_SETO',
        trainNumber: '5031M',
        trainName: 'サンライズ瀬戸',
        direction: 'outbound',
        isHoliday,
        customOrigin: '東京',
        customDestination: '高松',
        cars: 7,
        stops: tTokaidoDn.stops.map((s) => ({ ...s })),
      }));
      setCoupling(tTokaidoDn, tTokaidoSetoDn, 'JT-01', 'JT-21', '出雲市', '高松');

      // jr_tokaido_atami_toyohashi: CA-34(浜松) -> CA-42(豊橋) 延長（出雲・瀬戸）
      for (const tr of [tAtamiIzumoDn, tAtamiSetoDn]) {
        const idx34 = tr.stops.findIndex((s) => s.stationId === 'CA-34');
        if (idx34 !== -1) tr.stops = tr.stops.slice(0, idx34 + 1);
        const ext = buildInterpolatedStops(
          stations.jr_tokaido_atami_toyohashi,
          'CA-34', 'CA-42', DN_HAMAMATSU_DEP, DN_TOYOHASHI_PASS,
          { firstPassing: false, lastPassing: true }
        );
        appendStops(tr, ext);
        tr.cars = 7;
        tr.customOrigin = '東京';
      }
      tAtamiIzumoDn.customDestination = '出雲市';
      tAtamiSetoDn.customDestination = '高松';
      setCoupling(tAtamiIzumoDn, tAtamiSetoDn, 'CA-00', 'CA-42', '出雲市', '高松');
      linkPair(tTokaidoDn, tAtamiIzumoDn);
      linkPair(tTokaidoSetoDn, tAtamiSetoDn);

      // 豊橋 -> 米原 -> 京都 -> 大阪 -> 姫路 -> 上郡 -> 岡山（出雲・瀬戸ペア生成）
      const eastSegmentsDn = [
        { lineId: 'jr_tokaido_toyohashi_maibara', from: 'CA-42', to: 'CA-83', t0: DN_TOYOHASHI_PASS, t1: DN_MAIBARA_PASS, fp: true, lp: true },
        { lineId: 'jr_biwako', from: 'JR-A12', to: 'JR-A31', t0: DN_MAIBARA_PASS, t1: DN_KYOTO_PASS, fp: true, lp: true },
        { lineId: 'jr_kyoto', from: 'JR-A31', to: 'JR-A47', t0: DN_KYOTO_PASS, t1: DN_OSAKA_PASS, fp: true, lp: true },
        { lineId: 'jr_kobe', from: 'JR-A47', to: 'JR-A85', t0: DN_OSAKA_PASS, t1: DN_HIMEJI_ARR, fp: true, lp: false, lastDep: secToTime(DN_HIMEJI_DEP) },
        { lineId: 'jr_sanyo_himeji_kamigori', from: 'jr_sanyo_himeji_kamigori-01', to: 'jr_sanyo_himeji_kamigori-09', t0: DN_HIMEJI_DEP, t1: DN_KAMIGORI_PASS, fp: false, lp: true },
        { lineId: 'jr_sanyo_kamigori_okayama', from: 'JRSY1-01', to: 'JRSY1-12', t0: DN_KAMIGORI_PASS, t1: DN_OKAYAMA_ARR, fp: true, lp: false, lastDep: secToTime(DN_OKAYAMA_IZUMO_DEP) },
      ];

      let prevIzumo = tAtamiIzumoDn;
      let prevSeto = tAtamiSetoDn;

      for (const seg of eastSegmentsDn) {
        const stopsI = buildInterpolatedStops(stations[seg.lineId], seg.from, seg.to, seg.t0, seg.t1, {
          firstPassing: seg.fp, lastPassing: seg.lp, lastDep: seg.lastDep,
        });
        const stopsS = stopsI.map((s) => ({ ...s }));
        if (seg.lineId === 'jr_sanyo_kamigori_okayama') {
          stopsS[stopsS.length - 1].departureTime = secToTime(DN_OKAYAMA_SETO_DEP);
        }

        const iz = upsertTrip(data[seg.lineId], makeTrip({
          tripId: `${dk}_OUT_SR_${seg.lineId}_izumo`,
          lineId: seg.lineId,
          trainId: '5031M_IZUMO',
          trainNumber: '5031M',
          trainName: 'サンライズ出雲',
          direction: 'outbound',
          isHoliday,
          customOrigin: '東京',
          customDestination: '出雲市',
          cars: 7,
          stops: stopsI,
        }));
        const st = upsertTrip(data[seg.lineId], makeTrip({
          tripId: `${dk}_OUT_SR_${seg.lineId}_seto`,
          lineId: seg.lineId,
          trainId: '5031M_SETO',
          trainNumber: '5031M',
          trainName: 'サンライズ瀬戸',
          direction: 'outbound',
          isHoliday,
          customOrigin: '東京',
          customDestination: '高松',
          cars: 7,
          stops: stopsS,
        }));
        setCoupling(iz, st, seg.from, seg.to, '出雲市', '高松');
        linkPair(prevIzumo, iz);
        linkPair(prevSeto, st);
        prevIzumo = iz;
        prevSeto = st;
      }

      // 岡山 -> 高松（サンライズ瀬戸 5031M）
      const tUnoDn = upsertTrip(data.jr_uno, makeTrip({
        tripId: `${dk}_OUT_SR_jr_uno_seto`,
        lineId: 'jr_uno',
        trainId: '5031M_SETO',
        trainNumber: '5031M',
        trainName: 'サンライズ瀬戸',
        direction: 'outbound',
        isHoliday,
        customOrigin: '東京',
        customDestination: '高松',
        cars: 7,
        stops: buildInterpolatedStops(stations.jr_uno, 'JRL-01', 'JRL-08', DN_OKAYAMA_SETO_DEP, DN_CHAYAMACHI_PASS, {
          firstPassing: false, lastPassing: true,
        }),
      }));
      if (tSetoDn.stops[0].stationId !== 'JRM-01') {
        const ext = buildInterpolatedStops(stations.jr_seto_ohashi, 'JRM-01', 'JRM-05', DN_CHAYAMACHI_PASS, DN_KOJIMA_ARR, {
          firstPassing: true, lastPassing: false,
        });
        prependStops(tSetoDn, ext);
      }
      tSetoDn.cars = 7;
      tSetoDn.customOrigin = '東京';
      tSetoDn.customDestination = '高松';
      linkPair(prevSeto, tUnoDn);
      linkPair(tUnoDn, tSetoDn);

      // 岡山 -> 倉敷 -> 新見 -> 伯耆大山 -> 米子 -> 出雲市（サンライズ出雲 4031M）
      const tSanyoOkaKurDn = upsertTrip(data.jr_sanyo_okayama_itozaki, makeTrip({
        tripId: `${dk}_OUT_SR_jr_sanyo_okayama_itozaki_izumo`,
        lineId: 'jr_sanyo_okayama_itozaki',
        trainId: '4031M_IZUMO',
        trainNumber: '4031M',
        trainName: 'サンライズ出雲',
        direction: 'outbound',
        isHoliday,
        customOrigin: '東京',
        customDestination: '出雲市',
        cars: 7,
        stops: buildInterpolatedStops(stations.jr_sanyo_okayama_itozaki, 'JRSY2-01', 'JRSY2-05', DN_OKAYAMA_IZUMO_DEP, DN_KURASHIKI_ARR, {
          firstPassing: false, lastPassing: false,
        }),
      }));
      if (tHakubiDn.stops[tHakubiDn.stops.length - 1].stationId !== 'JRV-28') {
        const ext = buildInterpolatedStops(stations.jr_hakubi, 'JRV-14', 'JRV-28', DN_NIIMI_DEP, DN_HOKIDAISEN_PASS, {
          firstPassing: false, lastPassing: true,
        });
        appendStops(tHakubiDn, ext);
      }
      tHakubiDn.cars = 7;
      tHakubiDn.customOrigin = '東京';
      tHakubiDn.customDestination = '出雲市';
      const tSaninTYDn = upsertTrip(data.jr_sanin_tottori_yonago, makeTrip({
        tripId: `${dk}_OUT_SR_jr_sanin_tottori_yonago_izumo`,
        lineId: 'jr_sanin_tottori_yonago',
        trainId: '4031M_IZUMO',
        trainNumber: '4031M',
        trainName: 'サンライズ出雲',
        direction: 'outbound',
        isHoliday,
        customOrigin: '東京',
        customDestination: '出雲市',
        cars: 7,
        stops: buildInterpolatedStops(stations.jr_sanin_tottori_yonago, 'JRSN2-22', 'JRSN2-24', DN_HOKIDAISEN_PASS, DN_YONAGO_ARR, {
          firstPassing: true, lastPassing: false,
        }),
      }));
      tSaninDn.cars = 7;
      tSaninDn.customOrigin = '東京';
      tSaninDn.customDestination = '出雲市';

      linkPair(prevIzumo, tSanyoOkaKurDn);
      linkPair(tSanyoOkaKurDn, tHakubiDn);
      linkPair(tHakubiDn, tSaninTYDn);
      linkPair(tSaninTYDn, tSaninDn);
    } else {
      console.warn(`  [WARN] ${dk} 下りの基準サンライズトリップが不足しています`);
    }

    // ========================================================
    // 上り（inbound）: 高松・出雲市 -> 東京
    // ========================================================
    const tSetoUp = data.jr_seto_ohashi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '5032M'
    );
    const tSaninUp = data.jr_sanin_yonago_izumoshi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '4032M'
    );
    const tHakubiUp = data.jr_hakubi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '4032M'
    );
    const tSanyoKurOkaUp = data.jr_sanyo_okayama_itozaki.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '4032M'
    );
    const tKobeIzumoUp = data.jr_kobe.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '5032M' && (t.trainName || '').includes('出雲')
    );
    const tKobeSetoUp = data.jr_kobe.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '5032M' && (t.trainName || '').includes('瀬戸')
    );
    const tAtamiIzumoUp = data.jr_tokaido_atami_toyohashi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '5032M' && (t.trainName || '').includes('出雲')
    );
    const tAtamiSetoUp = data.jr_tokaido_atami_toyohashi.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '5032M' && (t.trainName || '').includes('瀬戸')
    );
    const tTokaidoUp = data.jr_tokaido.find(
      (t) => t.isHoliday === isHoliday && t.direction === 'inbound' && t.trainNumber === '5032M'
    );

    if (
      tSetoUp && tSaninUp && tHakubiUp && tSanyoKurOkaUp &&
      tKobeIzumoUp && tKobeSetoUp && tAtamiIzumoUp && tAtamiSetoUp && tTokaidoUp
    ) {
      // 高松 -> 児島 -> 茶屋町 -> 岡山（サンライズ瀬戸 5032M）
      if (tSetoUp.stops[tSetoUp.stops.length - 1].stationId !== 'JRM-01') {
        const ext = buildInterpolatedStops(stations.jr_seto_ohashi, 'JRM-05', 'JRM-01', UP_KOJIMA_DEP, UP_CHAYAMACHI_PASS, {
          firstPassing: false, lastPassing: true,
        });
        appendStops(tSetoUp, ext);
      }
      tSetoUp.cars = 7;
      tSetoUp.customOrigin = '高松';
      tSetoUp.customDestination = '東京';
      const tUnoUp = upsertTrip(data.jr_uno, makeTrip({
        tripId: `${dk}_INB_SR_jr_uno_seto`,
        lineId: 'jr_uno',
        trainId: '5032M_SETO',
        trainNumber: '5032M',
        trainName: 'サンライズ瀬戸',
        direction: 'inbound',
        isHoliday,
        customOrigin: '高松',
        customDestination: '東京',
        cars: 7,
        stops: buildInterpolatedStops(stations.jr_uno, 'JRL-08', 'JRL-01', UP_CHAYAMACHI_PASS, UP_OKAYAMA_SETO_ARR, {
          firstPassing: true, lastPassing: false, lastDep: secToTime(UP_OKAYAMA_DEP),
        }),
      }));
      linkPair(tSetoUp, tUnoUp);

      // 出雲市 -> 米子 -> 伯耆大山 -> 新見 -> 倉敷 -> 岡山（サンライズ出雲 4032M）
      tSaninUp.cars = 7;
      tSaninUp.customOrigin = '出雲市';
      tSaninUp.customDestination = '東京';
      const tSaninTYUp = upsertTrip(data.jr_sanin_tottori_yonago, makeTrip({
        tripId: `${dk}_INB_SR_jr_sanin_tottori_yonago_izumo`,
        lineId: 'jr_sanin_tottori_yonago',
        trainId: '4032M_IZUMO',
        trainNumber: '4032M',
        trainName: 'サンライズ出雲',
        direction: 'inbound',
        isHoliday,
        customOrigin: '出雲市',
        customDestination: '東京',
        cars: 7,
        stops: buildInterpolatedStops(stations.jr_sanin_tottori_yonago, 'JRSN2-24', 'JRSN2-22', UP_YONAGO_DEP, UP_HOKIDAISEN_PASS, {
          firstPassing: false, lastPassing: true,
        }),
      }));
      if (tHakubiUp.stops[0].stationId !== 'JRV-28') {
        const ext = buildInterpolatedStops(stations.jr_hakubi, 'JRV-28', 'JRV-14', UP_HOKIDAISEN_PASS, UP_NIIMI_ARR, {
          firstPassing: true, lastPassing: false,
        });
        prependStops(tHakubiUp, ext);
      }
      tHakubiUp.cars = 7;
      tHakubiUp.customOrigin = '出雲市';
      tHakubiUp.customDestination = '東京';
      tSanyoKurOkaUp.cars = 7;
      tSanyoKurOkaUp.customOrigin = '出雲市';
      tSanyoKurOkaUp.customDestination = '東京';
      linkPair(tSaninUp, tSaninTYUp);
      linkPair(tSaninTYUp, tHakubiUp);
      linkPair(tHakubiUp, tSanyoKurOkaUp);

      // 岡山 -> 上郡 -> 姫路
      const westToHimejiUp = [
        { lineId: 'jr_sanyo_kamigori_okayama', from: 'JRSY1-12', to: 'JRSY1-01', t0: UP_OKAYAMA_DEP, t1: UP_KAMIGORI_PASS, fp: false, lp: true },
        { lineId: 'jr_sanyo_himeji_kamigori', from: 'jr_sanyo_himeji_kamigori-09', to: 'jr_sanyo_himeji_kamigori-01', t0: UP_KAMIGORI_PASS, t1: UP_HIMEJI_ARR, fp: true, lp: false },
      ];
      let prevIzUp = tSanyoKurOkaUp;
      let prevSeUp = tUnoUp;
      for (const seg of westToHimejiUp) {
        const stopsI = buildInterpolatedStops(stations[seg.lineId], seg.from, seg.to, seg.t0, seg.t1, {
          firstPassing: seg.fp, lastPassing: seg.lp,
        });
        const stopsS = stopsI.map((s) => ({ ...s }));
        const iz = upsertTrip(data[seg.lineId], makeTrip({
          tripId: `${dk}_INB_SR_${seg.lineId}_izumo`,
          lineId: seg.lineId,
          trainId: '5032M_IZUMO',
          trainNumber: '5032M',
          trainName: 'サンライズ出雲',
          direction: 'inbound',
          isHoliday,
          customOrigin: '出雲市',
          customDestination: '東京',
          cars: 7,
          stops: stopsI,
        }));
        const st = upsertTrip(data[seg.lineId], makeTrip({
          tripId: `${dk}_INB_SR_${seg.lineId}_seto`,
          lineId: seg.lineId,
          trainId: '5032M_SETO',
          trainNumber: '5032M',
          trainName: 'サンライズ瀬戸',
          direction: 'inbound',
          isHoliday,
          customOrigin: '高松',
          customDestination: '東京',
          cars: 7,
          stops: stopsS,
        }));
        setCoupling(iz, st, seg.from, seg.to, '東京', '東京');
        linkPair(prevIzUp, iz);
        linkPair(prevSeUp, st);
        prevIzUp = iz;
        prevSeUp = st;
      }

      // 既存 jr_kobe (姫路 -> 大阪)
      tKobeIzumoUp.cars = 7;
      tKobeSetoUp.cars = 7;
      tKobeIzumoUp.customOrigin = '出雲市';
      tKobeSetoUp.customOrigin = '高松';
      tKobeIzumoUp.customDestination = '東京';
      tKobeSetoUp.customDestination = '東京';
      setCoupling(tKobeIzumoUp, tKobeSetoUp, 'JR-A85', 'JR-A47', '東京', '東京');
      linkPair(prevIzUp, tKobeIzumoUp);
      linkPair(prevSeUp, tKobeSetoUp);

      // 大阪 -> 京都 -> 米原 -> 豊橋
      const osakaToToyohashiUp = [
        { lineId: 'jr_kyoto', from: 'JR-A47', to: 'JR-A31', t0: UP_OSAKA_DEP, t1: UP_KYOTO_PASS, fp: false, lp: true },
        { lineId: 'jr_biwako', from: 'JR-A31', to: 'JR-A12', t0: UP_KYOTO_PASS, t1: UP_MAIBARA_PASS, fp: true, lp: true },
        { lineId: 'jr_tokaido_toyohashi_maibara', from: 'CA-83', to: 'CA-42', t0: UP_MAIBARA_PASS, t1: UP_TOYOHASHI_PASS, fp: true, lp: true },
      ];
      prevIzUp = tKobeIzumoUp;
      prevSeUp = tKobeSetoUp;
      for (const seg of osakaToToyohashiUp) {
        const stopsI = buildInterpolatedStops(stations[seg.lineId], seg.from, seg.to, seg.t0, seg.t1, {
          firstPassing: seg.fp, lastPassing: seg.lp,
        });
        const stopsS = stopsI.map((s) => ({ ...s }));
        const iz = upsertTrip(data[seg.lineId], makeTrip({
          tripId: `${dk}_INB_SR_${seg.lineId}_izumo`,
          lineId: seg.lineId,
          trainId: '5032M_IZUMO',
          trainNumber: '5032M',
          trainName: 'サンライズ出雲',
          direction: 'inbound',
          isHoliday,
          customOrigin: '出雲市',
          customDestination: '東京',
          cars: 7,
          stops: stopsI,
        }));
        const st = upsertTrip(data[seg.lineId], makeTrip({
          tripId: `${dk}_INB_SR_${seg.lineId}_seto`,
          lineId: seg.lineId,
          trainId: '5032M_SETO',
          trainNumber: '5032M',
          trainName: 'サンライズ瀬戸',
          direction: 'inbound',
          isHoliday,
          customOrigin: '高松',
          customDestination: '東京',
          cars: 7,
          stops: stopsS,
        }));
        setCoupling(iz, st, seg.from, seg.to, '東京', '東京');
        linkPair(prevIzUp, iz);
        linkPair(prevSeUp, st);
        prevIzUp = iz;
        prevSeUp = st;
      }

      // 既存 jr_tokaido_atami_toyohashi: CA-42(豊橋) -> CA-17(富士) を先頭から再構築（04:00境界跨ぎ対応）
      for (const tr of [tAtamiIzumoUp, tAtamiSetoUp]) {
        const idx17 = tr.stops.findIndex((s) => s.stationId === 'CA-17');
        if (idx17 !== -1) tr.stops = tr.stops.slice(idx17);
        const ext = buildInterpolatedStops(stations.jr_tokaido_atami_toyohashi, 'CA-42', 'CA-17', UP_TOYOHASHI_PASS, UP_FUJI_ARR, {
          firstPassing: true, lastPassing: false,
        });
        prependStops(tr, ext);
        tr.cars = 7;
        tr.customDestination = '東京';
      }
      tAtamiIzumoUp.customOrigin = '出雲市';
      tAtamiSetoUp.customOrigin = '高松';
      setCoupling(tAtamiIzumoUp, tAtamiSetoUp, 'CA-42', 'CA-00', '東京', '東京');
      linkPair(prevIzUp, tAtamiIzumoUp);
      linkPair(prevSeUp, tAtamiSetoUp);

      // 既存 jr_tokaido (熱海 -> 東京): 出雲・瀬戸を7両+7両で対称併結
      tTokaidoUp.trainName = 'サンライズ瀬戸';
      tTokaidoUp.cars = 7;
      tTokaidoUp.customOrigin = '高松';
      tTokaidoUp.customDestination = '東京';
      const tTokaidoIzumoUp = upsertTrip(data.jr_tokaido, makeTrip({
        tripId: `${dk}_INB_SR_jr_tokaido_izumo`,
        lineId: 'jr_tokaido',
        trainId: '5032M_IZUMO',
        trainNumber: '5032M',
        trainName: 'サンライズ出雲',
        direction: 'inbound',
        isHoliday,
        customOrigin: '出雲市',
        customDestination: '東京',
        cars: 7,
        stops: tTokaidoUp.stops.map((s) => ({ ...s })),
      }));
      setCoupling(tTokaidoIzumoUp, tTokaidoUp, 'JT-21', 'JT-01', '東京', '東京');
      linkPair(tAtamiIzumoUp, tTokaidoIzumoUp);
      linkPair(tAtamiSetoUp, tTokaidoUp);
    } else {
      console.warn(`  [WARN] ${dk} 上りの基準サンライズトリップが不足しています`);
    }
  }

  for (const id of lineIds) {
    const fp = path.join(ROOT, 'src/data/lines', id, 'globalTimetable.json');
    safeWriteJson(fp, data[id]);
  }
  console.log('  -> サンライズ瀬戸・出雲 全14路線の直通・併結ブリッジ完了');
}

if (require.main === module) {
  bridgeSunriseExpress();
}

module.exports = { bridgeSunriseExpress };
