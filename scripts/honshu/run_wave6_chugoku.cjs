// Wave 6 (中国エリア 全48路線) 実行スクリプト
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const ts = require('typescript');
const { fetchAreaRailways } = require('./osmFetcher.cjs');
const { indexOsmElements, buildRailGraph } = require('./geometryBuilder.cjs');
const { buildSingleLine, generateStaticShuttleTimetable } = require('./waveRunner.cjs');
const { WAVE6_JR_SPECS } = require('./specs_wave6_chugoku_jr.cjs');
const { WAVE6_PRIVATE_SPECS } = require('./specs_wave6_chugoku_private.cjs');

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
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const onlySet = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)) : null;
  const allSpecs = [...WAVE6_JR_SPECS, ...WAVE6_PRIVATE_SPECS].filter((s) => !onlySet || onlySet.has(s.lineId));
  const results = [];

  for (const spec of allSpecs) {
    console.log(`\n=== [Wave 6] ${spec.lineId} (${spec.name}) ===`);
    try {
      const osmData = await fetchAreaRailways(`wave6_${spec.lineId}`, spec.osmBbox);
      const osmIndex = indexOsmElements(osmData);
      const graph = buildRailGraph(osmIndex, null, 35);
      const res = await buildSingleLine(spec, osmIndex, graph, graph, { delayMs: 110 });
      if (spec.skipYahoo && spec.staticTimetable) {
        const stations = loadStationsTs(spec.lineId);
        res.trips = generateStaticShuttleTimetable({
          lineId: spec.lineId,
          stations,
          trainType: spec.staticTimetable.defaultType || 'local',
          cars: spec.defaultCars || 1,
          ...spec.staticTimetable,
        });
        res.ok = res.trips > 0;
      }
      console.log(`[RESULT]`, res);
      results.push(res);
    } catch (err) {
      console.error(`[ERROR] ${spec.lineId}:`, err.message);
      results.push({ lineId: spec.lineId, ok: false, error: err.message });
    }
  }
  console.log('\n=== Wave 6 中国サマリー ===');
  console.table(results);
  if (!onlySet) {
    fs.writeFileSync(path.resolve(__dirname, '../cache/wave6_summary.json'), JSON.stringify(results, null, 2), 'utf8');
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
