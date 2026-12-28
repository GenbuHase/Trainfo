// Yahoo! 詳細キャッシュから環状線（ディズニーリゾートライン等）の globalTimetable.json を完全復元する汎用スクリプト
const fs = require('fs');
const path = require('path');

function fmtTime(hhmm) {
  if (!hhmm) return null;
  const s = String(hhmm).padStart(4, '0');
  const hh = s.slice(0, 2);
  const mm = s.slice(2, 4);
  return `${hh}:${mm}:00`;
}

function buildCircularFromYahooCache(lineId, nameToId, defaultCars = 6) {
  const detailsPath = path.resolve(__dirname, `../cache/yahoo/${lineId}/all_train_details.json`);
  const outPath = path.resolve(__dirname, `../../src/data/lines/${lineId}/globalTimetable.json`);
  if (!fs.existsSync(detailsPath)) {
    throw new Error(`キャッシュがありません: ${detailsPath}`);
  }
  const details = JSON.parse(fs.readFileSync(detailsPath, 'utf8'));
  const trips = [];
  const entries = Array.isArray(details) ? details : Object.values(details);

  for (const d of entries) {
    const rawStops = (d.stopStation || []).filter((s) => nameToId[s.stationName]);
    if (rawStops.length < 2) continue;

    // 同一駅が2回以上登場する場合は、重複のない1周単位の区間を連続生成（またはそのまま保持）
    const stops = rawStops.map((s) => {
      const arr = fmtTime(s.arrivalTime || s.departureTime);
      const dep = fmtTime(s.departureTime || s.arrivalTime);
      return {
        stationId: nameToId[s.stationName],
        arrivalTime: arr,
        departureTime: dep,
        isPassing: false,
      };
    });

    const isHoliday = d.dayKey === 'holiday';
    const dayPrefix = isHoliday ? 'HD' : 'WD';
    const dir = d.direction === 'inbound' ? 'inbound' : 'outbound';
    const first = stops[0];
    const last = stops[stops.length - 1];
    const hhmm = (first.departureTime || first.arrivalTime || '00:00:00').slice(0, 5).replace(':', '');
    const tripId = `${dayPrefix}_${dir === 'outbound' ? 'OUT' : 'INB'}_${first.stationId}_${hhmm}_${d.trainId}`;

    trips.push({
      tripId,
      lineId,
      trainId: String(d.trainId),
      trainNumber: String(d.trainId),
      trainType: d.trainType || 'local',
      direction: dir,
      originStationId: first.stationId,
      destinationStationId: last.stationId,
      cars: defaultCars,
      isHoliday,
      stops,
    });
  }

  // 重複 tripId 排除
  const seen = new Set();
  const uniq = [];
  for (const t of trips) {
    if (seen.has(t.tripId)) continue;
    seen.add(t.tripId);
    uniq.push(t);
  }
  uniq.sort((a, b) => (a.isHoliday - b.isHoliday) || (a.stops[0].departureTime || '').localeCompare(b.stops[0].departureTime || ''));
  fs.writeFileSync(outPath, JSON.stringify(uniq, null, 2), 'utf8');
  console.log(`[${lineId}] 環状線復元完了: ${uniq.length} トリップ`);
  return uniq.length;
}

if (require.main === module) {
  buildCircularFromYahooCache(
    'disney_resort_line',
    {
      'リゾートゲートウェイ・ステーション': 'DRL-01',
      '東京ディズニーランド・ステーション': 'DRL-02',
      'ベイサイド・ステーション': 'DRL-03',
      '東京ディズニーシー・ステーション': 'DRL-04',
    },
    6
  );
}

module.exports = { buildCircularFromYahooCache };
