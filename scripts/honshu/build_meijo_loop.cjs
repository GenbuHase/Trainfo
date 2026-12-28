// 名古屋市営地下鉄名城線（環状線）の右回り(5381)・左回り(5390)を金山駅から全便取得し、
// 1周（または区間）単位のクリーンな globalTimetable.json & stationTimetables.json を復元するスクリプト
const fs = require('fs');
const path = require('path');

const ORDER = [
  '金山', '東別院', '上前津', '矢場町', '栄', '久屋大通', '名古屋城', '名城公園', '黒川', '志賀本通',
  '平安通', '大曽根', 'ナゴヤドーム前矢田', '砂田橋', '茶屋ヶ坂', '自由ヶ丘', '本山', '名古屋大学',
  '八事日赤', '八事', '総合リハビリセンター', '瑞穂運動場東', '新瑞橋', '妙音通', '堀田',
  '熱田神宮伝馬町', '熱田神宮西', '西高蔵',
];
const NAME_TO_ID = new Map(ORDER.map((n, i) => [n, `NGM-${String(i + 1).padStart(2, '0')}`]));
const ID_TO_IDX = new Map(ORDER.map((_, i) => [`NGM-${String(i + 1).padStart(2, '0')}`, i]));

function norm(s) {
  return (s || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/ヶ/g, 'ケ')
    .replace(/市役所/g, '名古屋城')
    .replace(/伝馬町/g, '熱田神宮伝馬町')
    .replace(/神宮西/g, '熱田神宮西')
    .replace(/熱田神宮熱田神宮/g, '熱田神宮')
    .trim();
}
const NORM_MAP = new Map(ORDER.map((n, i) => [norm(n), `NGM-${String(i + 1).padStart(2, '0')}`]));

function fmt(t) {
  if (!t) return null;
  const s = String(t).padStart(4, '0');
  return `${s.slice(0, 2)}:${s.slice(2, 4)}:00`;
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function fetchJson(url) {
  for (let i = 0; i < 4; i++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
      return m ? JSON.parse(m[1]) : null;
    } catch (e) {
      if (i === 3) throw e;
      await sleep(800 * (i + 1));
    }
  }
}

async function fetchDirectionTrains(ysid, groupId, kind, dir) {
  const url = `https://transit.yahoo.co.jp/timetable/${ysid}/${groupId}?kind=${kind}`;
  const data = await fetchJson(url);
  const ht = data?.props?.pageProps?.timetableItem?.hourTimeTable || [];
  const list = [];
  for (const h of ht) {
    for (const m of h.minTimeTable || []) {
      if (m.trainId) list.push({ trainId: String(m.trainId), hh: h.hour, mm: m.minute, dir, kind });
    }
  }
  return list;
}

async function fetchTrainDetail(ysid, groupId, kind, trainId, hh, mm) {
  const url = `https://transit.yahoo.co.jp/timetable/${ysid}/${groupId}/${trainId}?kind=${kind}&hh=${hh}&mm=${mm}`;
  const data = await fetchJson(url);
  return data?.props?.pageProps?.timetableStationTrainResult?.timetable?.stopStation || null;
}

async function main() {
  const cachePath = path.resolve(__dirname, '../cache/yahoo/nagoya_meijo/all_train_details.json');
  const existing = fs.existsSync(cachePath) ? JSON.parse(fs.readFileSync(cachePath, 'utf8')) : [];
  const existArr = Array.isArray(existing) ? existing : Object.values(existing);

  // 既存右回り(5381)と、左回り(5390)を金山(24877)から取得
  const ccwList = [
    ...(await fetchDirectionTrains('24877', '5390', 1, 'inbound')),
    ...(await fetchDirectionTrains('24877', '5390', 4, 'inbound')),
  ];
  console.log(`名城線 左回り(5390) 取得対象: ${ccwList.length} 本`);

  const ccwCacheFile = path.resolve(__dirname, '../cache/yahoo/nagoya_meijo/ccw_details.json');
  let ccwDetails = [];
  if (fs.existsSync(ccwCacheFile)) {
    ccwDetails = JSON.parse(fs.readFileSync(ccwCacheFile, 'utf8'));
    console.log(`左回りキャッシュ読込: ${ccwDetails.length} 本`);
  } else {
    const seenIds = new Set();
    for (let i = 0; i < ccwList.length; i++) {
      const it = ccwList[i];
      const k = `${it.kind}_${it.trainId}`;
      if (seenIds.has(k)) continue;
      seenIds.add(k);
      try {
        const stops = await fetchTrainDetail('24877', '5390', it.kind, it.trainId, it.hh, it.mm);
        if (stops && stops.length > 0) {
          ccwDetails.push({ trainId: it.trainId, dayKey: it.kind === 4 ? 'holiday' : 'weekday', direction: 'inbound', stopStation: stops });
        }
      } catch (e) {
        console.warn(`ccw fail ${it.trainId}:`, e.message);
      }
      if ((i + 1) % 40 === 0) process.stdout.write(`  ccw ${i + 1}/${ccwList.length}\r`);
      await sleep(75);
    }
    if (ccwDetails.length > 0) {
      fs.writeFileSync(ccwCacheFile, JSON.stringify(ccwDetails), 'utf8');
    }
    console.log(`\n左回り詳細保存完了: ${ccwDetails.length} 本`);
  }

  // 右回り(既存443本) + 左回り を統合し、1周(または重複なし連続区間)単位でトリップ構築
  const allEntries = [
    ...existArr.map((d) => ({ ...d, direction: 'outbound' })),
    ...ccwDetails.map((d) => ({ ...d, direction: 'inbound' })),
  ];

  const seenTrips = new Set();
  const trips = [];

  for (const d of allEntries) {
    const raw = (d.stopStation || []).map((s) => ({
      id: NORM_MAP.get(norm(s.stationName)) || null,
      arr: fmt(s.arrivalTime || s.departureTime),
      dep: fmt(s.departureTime || s.arrivalTime),
    })).filter((s) => s.id && s.arr && s.dep);
    if (raw.length < 2) continue;

    // 同一駅再訪で分割し、1周以下のクリーンなトリップを作る
    const isHoliday = d.dayKey === 'holiday';
    const dayPrefix = isHoliday ? 'HD' : 'WD';
    const dirTag = d.direction === 'outbound' ? 'OUT' : 'INB';
    const step = d.direction === 'outbound' ? 1 : -1;

    let chunk = [];
    let visited = new Set();
    const flush = (closeId = null) => {
      if (chunk.length < 2) { chunk = []; visited = new Set(); return; }
      const first = chunk[0];
      const last = chunk[chunk.length - 1];
      const key = `${dayPrefix}_${dirTag}_${first.stationId}_${first.departureTime}`;
      if (!seenTrips.has(key)) {
        seenTrips.add(key);
        const stops = chunk.map((st, idx) => {
          if (idx === 0) return { ...st, arrivalTime: st.departureTime };
          if (idx === chunk.length - 1) return { ...st, departureTime: st.arrivalTime };
          return st;
        });
        const hhmm = first.departureTime.slice(0, 5).replace(':', '');
        trips.push({
          tripId: `${dayPrefix}_${dirTag}_${first.stationId}_${hhmm}_${d.trainId}`,
          lineId: 'nagoya_meijo',
          trainId: String(d.trainId),
          trainNumber: String(d.trainId),
          trainType: 'local',
          direction: d.direction,
          originStationId: first.stationId,
          destinationStationId: last.stationId,
          customDestination: d.direction === 'outbound' ? '右回り（環状）' : '左回り（環状）',
          cars: 6,
          isHoliday,
          stops,
        });
      }
      chunk = [];
      visited = new Set();
      void closeId;
    };

    for (const s of raw) {
      if (chunk.length > 0) {
        const prevIdx = ID_TO_IDX.get(chunk[chunk.length - 1].stationId);
        const curIdx = ID_TO_IDX.get(s.id);
        const expected = (prevIdx + step + ORDER.length) % ORDER.length;
        if (curIdx !== expected) {
          flush();
        }
      }
      if (visited.has(s.id)) {
        // 1周完了：開始駅を末尾に追加して flush し、次の周回を開始
        if (chunk[0].stationId === s.id && chunk.length === ORDER.length) {
          chunk.push({ stationId: s.id, arrivalTime: s.arr, departureTime: s.arr, isPassing: false });
        }
        flush(s.id);
      }
      chunk.push({ stationId: s.id, arrivalTime: s.arr, departureTime: s.dep, isPassing: false });
      visited.add(s.id);
    }
    flush();
  }

  trips.sort((a, b) => (a.isHoliday - b.isHoliday) || a.stops[0].departureTime.localeCompare(b.stops[0].departureTime));
  fs.writeFileSync(path.resolve(__dirname, '../../src/data/lines/nagoya_meijo/globalTimetable.json'), JSON.stringify(trips, null, 2), 'utf8');

  // stationTimetables.json 再生成
  const stStore = { weekday: {}, holiday: {} };
  for (const t of trips) {
    const bucket = t.isHoliday ? stStore.holiday : stStore.weekday;
    for (let i = 0; i < t.stops.length - 1; i++) {
      const s = t.stops[i];
      if (!bucket[s.stationId]) bucket[s.stationId] = { inbound: [], outbound: [] };
      bucket[s.stationId][t.direction].push({
        trainId: t.trainId,
        trainNumber: t.trainNumber,
        trainType: t.trainType,
        departureTime: s.departureTime,
        destinationStationId: t.destinationStationId,
        destinationName: t.customDestination,
      });
    }
  }
  for (const day of ['weekday', 'holiday']) {
    for (const sid of Object.keys(stStore[day])) {
      stStore[day][sid].inbound.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
      stStore[day][sid].outbound.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }
  }
  fs.writeFileSync(path.resolve(__dirname, '../../src/data/lines/nagoya_meijo/stationTimetables.json'), JSON.stringify(stStore, null, 2), 'utf8');

  const cwCnt = trips.filter((t) => t.direction === 'outbound').length;
  const ccwCnt = trips.filter((t) => t.direction === 'inbound').length;
  console.log(`nagoya_meijo 完全復元完了: 計=${trips.length}便 (右回り=${cwCnt}, 左回り=${ccwCnt})`);
}

main().catch((e) => { console.error(e); process.exit(1); });
