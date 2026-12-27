// Wave 2 の要修正13路線を再構築するスクリプト
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const ts = require('typescript');
const { fetchAreaRailways, fetchSpecialWay } = require('./osmFetcher.cjs');
const { indexOsmElements, buildRailGraph } = require('./geometryBuilder.cjs');
const { buildSingleLine, generateStaticShuttleTimetable } = require('./waveRunner.cjs');
const { WAVE2_PART1_SPECS } = require('./specs_wave2_tokai.cjs');
const { WAVE2_PART2_SPECS } = require('./specs_wave2_tokai_part2.cjs');

const FORCE_OSM = new Set(['akechi', 'sangi_hokusei']);
const REDO_YAHOO = new Set(['nagaragawa', 'linimo']);
const TARGETS = new Set([
  'oigawa_main', 'oigawa_ikawa',
  'nagoya_higashiyama', 'nagoya_meijo', 'nagoya_tsurumai', 'nagoya_sakuradori', 'nagoya_kamiiida',
  'linimo', 'yutorito', 'akechi', 'nagaragawa', 'sangi_hokusei', 'iga_railway',
]);

function loadStationsTs(lineId) {
  const filePath = path.resolve(__dirname, `../../src/data/lines/${lineId}/stations.ts`);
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

async function main() {
  const allSpecs = [...WAVE2_PART1_SPECS, ...WAVE2_PART2_SPECS].filter((s) => TARGETS.has(s.lineId));
  const results = [];

  for (const spec of allSpecs) {
    console.log(`\n=== [Fix Wave 2] ${spec.lineId} (${spec.name}) ===`);
    const osmData = spec.osmCustomQl
      ? await fetchSpecialWay(`wave2_${spec.lineId}`, spec.osmCustomQl)
      : await fetchAreaRailways(`wave2_${spec.lineId}`, spec.osmBbox, undefined, { force: FORCE_OSM.has(spec.lineId) });
    const osmIndex = indexOsmElements(osmData);
    const graph = spec.osmCustomQl
      ? buildRailGraph(osmIndex, (w) => Boolean(w.tags?.highway === 'bus_guideway' || w.tags?.railway), 60)
      : buildRailGraph(osmIndex, null, spec.snapGapMeters || 50);
    const res = await buildSingleLine(spec, osmIndex, graph, graph, {
      skipYahooImport: !REDO_YAHOO.has(spec.lineId) && !spec.skipYahoo,
      bypassCache: REDO_YAHOO.has(spec.lineId),
      delayMs: 120,
    });
    if (spec.skipYahoo && spec.staticTimetable) {
      const stations = loadStationsTs(spec.lineId);
      res.trips = generateStaticShuttleTimetable({
        lineId: spec.lineId,
        stations,
        cars: spec.defaultCars || 1,
        ...spec.staticTimetable,
      });
      res.ok = res.trips > 0;
    }
    console.log('[RESULT]', res);
    results.push(res);
  }
  console.table(results);
}

main().catch((e) => { console.error(e); process.exit(1); });
