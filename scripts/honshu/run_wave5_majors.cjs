// Wave 5 (関西大手私鉄5社 全56路線) 実行スクリプト
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const ts = require('typescript');
const { fetchAreaRailways } = require('./osmFetcher.cjs');
const { indexOsmElements, buildRailGraph } = require('./geometryBuilder.cjs');
const { buildSingleLine, generateStaticShuttleTimetable } = require('./waveRunner.cjs');
const { WAVE5_KINTETSU_SPECS } = require('./specs_wave5_kintetsu.cjs');
const { WAVE5_OTHER4_SPECS } = require('./specs_wave5_other4.cjs');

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

const OPERATOR_PATTERNS = {
  '近畿日本鉄道': /近鉄|近畿日本/,
  '南海電気鉄道': /南海|泉北/,
  '阪急電鉄': /阪急/,
  '阪神電気鉄道': /阪神/,
  '京阪電気鉄道': /京阪/,
};

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const onlySet = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)) : null;
  const allSpecs = [...WAVE5_KINTETSU_SPECS, ...WAVE5_OTHER4_SPECS].filter((s) => !onlySet || onlySet.has(s.lineId));
  const results = [];

  for (const spec of allSpecs) {
    console.log(`\n=== [Wave 5] ${spec.lineId} (${spec.name}) ===`);
    try {
      const osmData = await fetchAreaRailways(`wave5_${spec.lineId}`, spec.osmBbox);
      const osmIndex = indexOsmElements(osmData);
      const opPattern = OPERATOR_PATTERNS[spec.operator];
      const opGraph = opPattern
        ? buildRailGraph(
            osmIndex,
            (w) => !/^(yard|siding|spur)$/.test(w.tags?.service || '') && opPattern.test((w.tags?.operator || '') + (w.tags?.name || '') + (w.tags?.network || '')),
            35
          )
        : buildRailGraph(osmIndex, null, 35);
      const fallbackGraph = buildRailGraph(osmIndex, null, 40);
      const res = await buildSingleLine(spec, osmIndex, opGraph, fallbackGraph, { delayMs: 110 });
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
  console.log('\n=== Wave 5 関西大手私鉄サマリー ===');
  console.table(results);
  if (!onlySet) {
    fs.writeFileSync(path.resolve(__dirname, '../cache/wave5_summary.json'), JSON.stringify(results, null, 2), 'utf8');
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
