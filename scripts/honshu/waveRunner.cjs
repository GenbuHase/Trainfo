// 複数路線バッチ実行ランナー（OSM取得 → ジオメトリ構築 → Yahoo! config → 時刻表生成）
const fs = require('fs');
const path = require('path');
const { runYahooPipeline } = require('../common/yahoo/index.cjs');
const {
  indexOsmElements,
  buildRailGraph,
  buildLineGeometryFromOsm,
  buildDefaultTrainTypes,
  writeLineModuleFiles,
} = require('./geometryBuilder.cjs');
const { probeLineYahooConfig } = require('./yahooAutoConfig.cjs');

/**
 * Station[] オブジェクトを生成
 */
function buildStationObjects(spec, snappedCoords) {
  const defaultStopping = spec.defaultStoppingTypes || Object.keys(buildDefaultTrainTypes(spec));
  return spec.stations.map((s, idx) => {
    const coord = snappedCoords[idx] || [s.lat || 0, s.lng || 0];
    const obj = {
      id: s.id,
      lineId: spec.lineId,
      number: s.number != null ? s.number : idx + 1,
      name: s.name,
      nameKana: s.nameKana || '',
      nameEn: s.nameEn || '',
      lat: coord[0],
      lng: coord[1],
      transfers: s.transfers || [],
      address: s.address || '',
      platforms: s.platforms || { inbound: '上りホーム', outbound: '下りホーム' },
      stoppingTypes: s.stoppingTypes || defaultStopping,
      isMajor: s.isMajor != null ? s.isMajor : (idx === 0 || idx === spec.stations.length - 1),
      facilities: s.facilities || {
        elevator: true,
        restroom: true,
        multipurposeToilet: true,
        waitingRoom: true,
        ticketOffice: idx === 0 || idx === spec.stations.length - 1,
      },
    };
    if (s.stationNumber) {
      obj.stationNumber = s.stationNumber;
    }
    return obj;
  });
}

/**
 * 1路線の全データ（geometry, stations, trainTypes, index, config, timetable）を生成
 */
async function buildSingleLine(spec, osmIndex, globalGraph, fallbackGraph = null, options = {}) {
  const { skipYahooImport = false, delayMs = 120, bypassCache = false } = options;

  // 1. 路線固有のフィルタがあれば専用グラフ構築
  const lineGraph = spec.wayFilter ? buildRailGraph(osmIndex, spec.wayFilter, spec.snapGapMeters || 25) : globalGraph;
  const lineFallback = spec.strictLineGraph ? lineGraph : (fallbackGraph || globalGraph);

  const { snappedCoords, segments, straightFallbackCount, missing } = buildLineGeometryFromOsm({
    spec,
    index: osmIndex,
    graph: lineGraph,
    fallbackGraph: lineFallback,
    pairEdges: spec.pairEdges,
  });

  const stations = buildStationObjects(spec, snappedCoords);
  const trainTypes = buildDefaultTrainTypes(spec);

  writeLineModuleFiles({ spec, stations, segments, trainTypes });

  const summary = {
    lineId: spec.lineId,
    stations: stations.length,
    segments: segments.length,
    straightFallbackCount,
    missingCoords: missing.length,
    yahooFound: 0,
    trips: 0,
    ok: false,
  };

  if (spec.skipYahoo) {
    summary.ok = true;
    return summary;
  }

  // 2. Yahoo! config 自動生成（既存 config があっても上書き or 指定で再生成）
  const specWithCoords = { ...spec, stations };
  const probeRes = await probeLineYahooConfig(specWithCoords);
  summary.yahooFound = probeRes.found;

  // 3. Yahoo! パイプライン実行
  if (!skipYahooImport && probeRes.found >= 2) {
    try {
      const cfg = require(probeRes.configPath);
      await runYahooPipeline(cfg, { bypassCache, delayMs });
      const gPath = path.resolve(cfg.outputPaths.globalTimetable);
      if (fs.existsSync(gPath)) {
        const trips = JSON.parse(fs.readFileSync(gPath, 'utf8'));
        summary.trips = trips.length;
        summary.ok = trips.length > 0;
      }
    } catch (err) {
      console.error(`[RUNNER ERR] ${spec.lineId} Yahoo pipeline failed:`, err.message);
      summary.error = err.message;
    }
  } else if (skipYahooImport) {
    summary.ok = true;
  }

  return summary;
}

/**
 * 決定論的時刻表生成（Yahoo! 非掲載のケーブルカー・観光鉄道用）
 */
function generateStaticShuttleTimetable({
  lineId,
  stations,
  trainType = 'local',
  cars = 1,
  startHour = 9,
  endHour = 17,
  intervalMin = 20,
  runSeconds = 360,
  dwellSeconds = 120,
  originDestNames = null,
}) {
  const trips = [];
  const stationTimetables = { weekday: {}, holiday: {} };
  for (const day of ['weekday', 'holiday']) {
    for (const s of stations) {
      stationTimetables[day][s.id] = { inbound: [], outbound: [] };
    }
  }

  const fmt = (sec) => {
    const s = ((sec % 86400) + 86400) % 86400;
    const hh = String(Math.floor(s / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  };

  const outDest = originDestNames?.outbound || stations[stations.length - 1].name;
  const inDest = originDestNames?.inbound || stations[0].name;
  const segCount = Math.max(1, stations.length - 1);
  const perSeg = Math.round(runSeconds / segCount);

  for (const isHoliday of [false, true]) {
    const dayKey = isHoliday ? 'holiday' : 'weekday';
    const dayPrefix = isHoliday ? 'HD' : 'WD';
    let num = 1;
    for (let t = startHour * 3600; t <= endHour * 3600; t += intervalMin * 60) {
      // 下り
      const outNo = `${num}レ`;
      const outId = `${dayPrefix}_OUT_${lineId}_${String(Math.floor(t / 3600)).padStart(2, '0')}${String(Math.floor((t % 3600) / 60)).padStart(2, '0')}_${num}`;
      const outStops = stations.map((s, idx) => {
        const arr = idx === 0 ? t : t + idx * perSeg + Math.max(0, idx - 1) * 30;
        const dep = idx === stations.length - 1 ? arr : arr + (idx === 0 ? 0 : 30);
        return { stationId: s.id, arrivalTime: fmt(arr), departureTime: fmt(dep), isPassing: false };
      });
      trips.push({
        tripId: outId,
        lineId,
        trainId: `${dayPrefix}_O_${num}`,
        trainNumber: outNo,
        trainType,
        direction: 'outbound',
        originStationId: stations[0].id,
        destinationStationId: stations[stations.length - 1].id,
        customOrigin: stations[0].name,
        customDestination: outDest,
        cars,
        isHoliday,
        stops: outStops,
      });
      for (let i = 0; i < outStops.length - 1; i++) {
        const st = stations[i];
        const sec = t + i * (perSeg + 30);
        stationTimetables[dayKey][st.id].outbound.push({
          h: Math.floor(sec / 3600),
          m: Math.floor((sec % 3600) / 60),
          time: String(Math.floor((sec % 3600) / 60)).padStart(2, '0'),
          t: trainType,
          d: outDest,
          no: outNo,
          sec,
          tripId: outId,
        });
      }

      // 上り（同時刻または折り返し後）
      const inStart = t + (dwellSeconds > 0 ? 0 : 0);
      const inNo = `${num + 1}レ`;
      const inId = `${dayPrefix}_INB_${lineId}_${String(Math.floor(inStart / 3600)).padStart(2, '0')}${String(Math.floor((inStart % 3600) / 60)).padStart(2, '0')}_${num + 1}`;
      const rev = [...stations].reverse();
      const inStops = rev.map((s, idx) => {
        const arr = idx === 0 ? inStart : inStart + idx * perSeg + Math.max(0, idx - 1) * 30;
        const dep = idx === rev.length - 1 ? arr : arr + (idx === 0 ? 0 : 30);
        return { stationId: s.id, arrivalTime: fmt(arr), departureTime: fmt(dep), isPassing: false };
      });
      trips.push({
        tripId: inId,
        lineId,
        trainId: `${dayPrefix}_I_${num + 1}`,
        trainNumber: inNo,
        trainType,
        direction: 'inbound',
        originStationId: rev[0].id,
        destinationStationId: rev[rev.length - 1].id,
        customOrigin: rev[0].name,
        customDestination: inDest,
        cars,
        isHoliday,
        stops: inStops,
      });
      for (let i = 0; i < inStops.length - 1; i++) {
        const st = rev[i];
        const sec = inStart + i * (perSeg + 30);
        stationTimetables[dayKey][st.id].inbound.push({
          h: Math.floor(sec / 3600),
          m: Math.floor((sec % 3600) / 60),
          time: String(Math.floor((sec % 3600) / 60)).padStart(2, '0'),
          t: trainType,
          d: inDest,
          no: inNo,
          sec,
          tripId: inId,
        });
      }
      num += 2;
    }
  }

  const outDir = path.resolve(__dirname, `../../src/data/lines/${lineId}`);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'globalTimetable.json'), JSON.stringify(trips, null, 2), 'utf8');
  fs.writeFileSync(path.join(outDir, 'stationTimetables.json'), JSON.stringify(stationTimetables, null, 2), 'utf8');
  return trips.length;
}

module.exports = {
  buildStationObjects,
  buildSingleLine,
  generateStaticShuttleTimetable,
};
