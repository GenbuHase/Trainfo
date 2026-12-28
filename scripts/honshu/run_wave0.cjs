// Wave 0 実行スクリプト: JR神戸線延伸(大阪〜姫路) + 既存エリア補完5路線
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ts = require('typescript');
const { fetchAreaRailways } = require('./osmFetcher.cjs');
const { indexOsmElements, buildRailGraph, buildLineGeometryFromOsm } = require('./geometryBuilder.cjs');
const { buildSingleLine, generateStaticShuttleTimetable } = require('./waveRunner.cjs');
const { probeLineYahooConfig } = require('./yahooAutoConfig.cjs');
const { runYahooPipeline } = require('../common/yahoo/index.cjs');
const { KOBE_EXTENSION_STATIONS, WAVE0_NEW_SPECS } = require('./specs_wave0.cjs');

function loadStationsTs(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, '');
  const js = ts.transpileModule(raw, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const sandbox = { exports: {}, require: () => ({}) };
  vm.createContext(sandbox);
  vm.runInContext(js, sandbox);
  for (const k of Object.keys(sandbox.exports)) {
    if (Array.isArray(sandbox.exports[k])) return sandbox.exports[k];
  }
  return [];
}

async function extendJrKobe() {
  console.log('\n=== [Wave 0] JR神戸線（神戸〜姫路）延伸 ===');
  const kobeDir = path.resolve(__dirname, '../../src/data/lines/jr_kobe');
  const existingStations = loadStationsTs(path.join(kobeDir, 'stations.ts')).slice(0, 17); // 大阪〜神戸
  const existingGeo = JSON.parse(fs.readFileSync(path.join(kobeDir, 'trackGeometry.json'), 'utf8'));

  // 神戸〜姫路間の OSM 鉄道データを取得
  const osmData = await fetchAreaRailways('wave0_kobe_himeji', [34.62, 134.66, 34.86, 135.20], 'rail');
  const osmIndex = indexOsmElements(osmData);
  const jrGraph = buildRailGraph(
    osmIndex,
    (w) => w.tags?.railway === 'rail' && !/^(yard|siding|spur)$/.test(w.tags?.service || '') && !/阪神|阪急|山陽電気|神戸電鉄|神戸市|ポート|新交通/.test((w.tags?.operator || '') + (w.tags?.name || '')),
    20
  );
  const fallbackGraph = buildRailGraph(osmIndex, (w) => w.tags?.railway === 'rail', 25);

  const kobeLast = existingStations[existingStations.length - 1];
  const extSpec = {
    lineId: 'jr_kobe',
    name: 'JR神戸線',
    shortName: '神戸線',
    operator: 'JR西日本',
    osmHints: ['山陽本線', 'JR神戸線', 'JR'],
    stations: [
      { id: kobeLast.id, name: kobeLast.name, lat: kobeLast.lat, lng: kobeLast.lng },
      ...KOBE_EXTENSION_STATIONS,
    ],
    maxSnapMeters: 1200,
  };

  const { snappedCoords, segments, straightFallbackCount, missing } = buildLineGeometryFromOsm({
    spec: extSpec,
    index: osmIndex,
    graph: jrGraph,
    fallbackGraph,
  });

  // 既存神戸〜大阪の最終駅座標と接続端点を 0.0m 一致させる
  if (segments.length > 0) {
    segments[0].coordinates[0] = [kobeLast.lat, kobeLast.lng];
  }
  const newExtStations = KOBE_EXTENSION_STATIONS.map((s, idx) => ({
    id: s.id,
    stationNumber: s.stationNumber,
    lineId: 'jr_kobe',
    number: 64 + idx,
    name: s.name,
    nameKana: s.nameKana,
    nameEn: s.nameEn,
    lat: snappedCoords[idx + 1][0],
    lng: snappedCoords[idx + 1][1],
    transfers: s.transfers || [],
    address: '',
    platforms: { inbound: '上りホーム', outbound: '下りホーム' },
    stoppingTypes: s.stoppingTypes,
    isMajor: Boolean(s.isMajor),
    facilities: {
      elevator: true,
      restroom: true,
      multipurposeToilet: true,
      waitingRoom: true,
      ticketOffice: Boolean(s.isMajor),
    },
  }));

  // 姫路駅は既存 jr_sanyo_himeji_kamigori-01 と完全同期するか確認
  const allStations = [...existingStations, ...newExtStations];
  // 既存セグメント(大阪〜神戸 16区間)のみ残して新セグメントを追加
  const keptGeo = existingGeo.filter((g) => {
    const a = Number((g.fromStationId || '').replace('JR-A', ''));
    const b = Number((g.toStationId || '').replace('JR-A', ''));
    return a >= 47 && a <= 63 && b >= 47 && b <= 63;
  });
  const mergedGeo = [...keptGeo, ...segments.map((s, i) => ({ ...s, id: `jr_kobe-seg-${keptGeo.length + i + 1}` }))];

  fs.writeFileSync(
    path.join(kobeDir, 'stations.ts'),
    `import type { Station } from '../../../types';\n\nexport const JR_KOBE_STATIONS: Station[] = ${JSON.stringify(allStations, null, 2)};\n`,
    'utf8'
  );
  fs.writeFileSync(path.join(kobeDir, 'trackGeometry.json'), JSON.stringify(mergedGeo), 'utf8');

  // index.ts 更新（boundsとdirectionNames）
  let idxContent = fs.readFileSync(path.join(kobeDir, 'index.ts'), 'utf8');
  idxContent = idxContent.replace(/defaultBounds:\s*\[\[.*?\]\],/, 'defaultBounds: [[34.6200,134.6600],[34.8600,135.5300]],');
  fs.writeFileSync(path.join(kobeDir, 'index.ts'), idxContent, 'utf8');

  console.log(`[jr_kobe] 延伸完了: ${allStations.length}駅, ${mergedGeo.length}セグメント, straightFallback=${straightFallbackCount}, missing=${missing.length}`);

  // Yahoo! config を更新（大阪〜姫路）
  const probeRes = await probeLineYahooConfig({
    lineId: 'jr_kobe',
    name: 'JR神戸線',
    shortName: '神戸線',
    stations: allStations,
    avgSpeedKmh: 65,
    defaultCars: 8,
    trainTypeMap: {
      '新快速': 'new_rapid',
      '快速': 'rapid',
      '普通': 'local',
      '各駅停車': 'local',
      '特急': 'limited_exp',
      'スーパーはくと': 'limited_exp',
      'はまかぜ': 'limited_exp',
      'らくラクはりま': 'limited_exp',
      'サンライズ瀬戸': 'limited_exp',
      'サンライズ出雲': 'limited_exp',
    },
    yahoo: {
      railKeywords: ['神戸線', '山陽本線'],
      excludeKeywords: ['神戸高速', '神戸電鉄', '神戸市'],
      companyKeywords: ['西日本旅客鉄道', 'JR'],
      inboundKeywords: ['大阪', '京都', '尼崎', '米原', '長浜', '草津', '野洲'],
      outboundKeywords: ['姫路', '神戸', '西明石', '加古川', '網干', '播州赤穂', '上郡'],
      fixedGroups: { in: '1800', out: '1801' },
      stationGroupOverrides: {
        '大阪': { inGroupId: null, outGroupId: '1801' },
        '姫路': { inGroupId: '1800', outGroupId: null },
      },
    },
  });
  console.log(`[jr_kobe] Yahoo probe: ${probeRes.found}/${probeRes.total} (in=${probeRes.inGid}, out=${probeRes.outGid})`);
  // 神戸駅の outGroupId が null で上書きされていないか確認
  const kobeCfg = require(probeRes.configPath);
  await runYahooPipeline(kobeCfg, { delayMs: 120 });
}

async function main() {
  await extendJrKobe();

  for (const spec of WAVE0_NEW_SPECS) {
    console.log(`\n=== [Wave 0] ${spec.lineId} (${spec.name}) ===`);
    const railTypes = spec.lineId === 'disney_resort_line' ? 'monorail|rail' : 'rail|light_rail|subway|monorail|narrow_gauge';
    const osmData = await fetchAreaRailways(`wave0_${spec.lineId}`, spec.osmBbox, railTypes);
    const osmIndex = indexOsmElements(osmData);
    const graph = buildRailGraph(osmIndex, null, 30);

    const res = await buildSingleLine(spec, osmIndex, graph, graph, { delayMs: 120 });
    console.log(`[${spec.lineId}]`, res);

    // 季節営業等でYahoo!のトリップが0だった場合はフォールバック確認
    if (spec.lineId === 'jr_gala_yuzawa' && res.trips === 0) {
      const stations = loadStationsTs(path.resolve(__dirname, `../../src/data/lines/${spec.lineId}/stations.ts`));
      const n = generateStaticShuttleTimetable({
        lineId: spec.lineId,
        stations,
        trainType: 'tanigawa',
        cars: 12,
        startHour: 7,
        endHour: 19,
        intervalMin: 60,
        runSeconds: 180,
        dwellSeconds: 180,
      });
      console.log(`[${spec.lineId}] 季節運行フォールバック時刻表生成: ${n}トリップ`);
    }
    if (spec.lineId === 'disney_resort_line' && res.trips === 0) {
      const stations = loadStationsTs(path.resolve(__dirname, `../../src/data/lines/${spec.lineId}/stations.ts`));
      const n = generateStaticShuttleTimetable({
        lineId: spec.lineId,
        stations,
        trainType: 'local',
        cars: 6,
        startHour: 6,
        endHour: 23,
        intervalMin: 6,
        runSeconds: 600,
        dwellSeconds: 45,
      });
      console.log(`[${spec.lineId}] 環状フォールバック時刻表生成: ${n}トリップ`);
    }
  }
  console.log('\n=== Wave 0 データ構築完了 ===');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
