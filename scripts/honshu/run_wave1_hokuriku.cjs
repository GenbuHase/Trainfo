// Wave 1 (北陸エリア全22路線) 実行スクリプト
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const ts = require('typescript');
const { fetchAreaRailways } = require('./osmFetcher.cjs');
const { indexOsmElements, buildRailGraph } = require('./geometryBuilder.cjs');
const { buildSingleLine, generateStaticShuttleTimetable } = require('./waveRunner.cjs');
const { WAVE1_PART1_SPECS } = require('./specs_wave1_hokuriku.cjs');
const { WAVE1_PART2_SPECS } = require('./specs_wave1_hokuriku_toyama.cjs');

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
  const allSpecs = [...WAVE1_PART1_SPECS, ...WAVE1_PART2_SPECS];
  const results = [];

  for (const spec of allSpecs) {
    console.log(`\n=== [Wave 1] ${spec.lineId} (${spec.name}) ===`);
    try {
      const osmData = await fetchAreaRailways(`wave1_${spec.lineId}`, spec.osmBbox);
      const osmIndex = indexOsmElements(osmData);
      const mainGraph = buildRailGraph(osmIndex, null, 35);
      const fallbackGraph = buildRailGraph(
        osmIndex,
        (w) => w.tags?.railway && /^(rail|light_rail|subway|tram|monorail|funicular|narrow_gauge|preserved)$/.test(w.tags.railway),
        45
      );
      const res = await buildSingleLine(spec, osmIndex, mainGraph, fallbackGraph, { delayMs: 120 });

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
      console.log(`[RESULT]`, res);
      results.push(res);
    } catch (err) {
      console.error(`[ERROR] ${spec.lineId}:`, err.message);
      results.push({ lineId: spec.lineId, ok: false, error: err.message });
    }
  }

  console.log('\n=== Wave 1 北陸サマリー ===');
  console.table(results);
  fs.writeFileSync(path.resolve(__dirname, '../cache/wave1_summary.json'), JSON.stringify(results, null, 2), 'utf8');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
