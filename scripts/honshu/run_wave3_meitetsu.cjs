// Wave 3 (名古屋鉄道 全21路線) 実行スクリプト
const path = require('path');
const fs = require('fs');
const { fetchAreaRailways } = require('./osmFetcher.cjs');
const { indexOsmElements, buildRailGraph } = require('./geometryBuilder.cjs');
const { buildSingleLine } = require('./waveRunner.cjs');
const { WAVE3_MEITETSU_SPECS } = require('./specs_wave3_meitetsu.cjs');

async function main() {
  const results = [];
  for (const spec of WAVE3_MEITETSU_SPECS) {
    console.log(`\n=== [Wave 3] ${spec.lineId} (${spec.name}) ===`);
    try {
      const osmData = await fetchAreaRailways(`wave3_${spec.lineId}`, spec.osmBbox, 'rail');
      const osmIndex = indexOsmElements(osmData);
      const meitetsuGraph = buildRailGraph(
        osmIndex,
        (w) => w.tags?.railway === 'rail' && !/^(yard|siding|spur)$/.test(w.tags?.service || '') && /名鉄|名古屋鉄道/.test((w.tags?.operator || '') + (w.tags?.name || '') + (w.tags?.network || '')),
        35
      );
      const fallbackGraph = buildRailGraph(osmIndex, (w) => w.tags?.railway === 'rail', 40);
      const res = await buildSingleLine(spec, osmIndex, meitetsuGraph, fallbackGraph, { delayMs: 110 });
      console.log(`[RESULT]`, res);
      results.push(res);
    } catch (err) {
      console.error(`[ERROR] ${spec.lineId}:`, err.message);
      results.push({ lineId: spec.lineId, ok: false, error: err.message });
    }
  }
  console.log('\n=== Wave 3 名鉄サマリー ===');
  console.table(results);
  fs.writeFileSync(path.resolve(__dirname, '../cache/wave3_summary.json'), JSON.stringify(results, null, 2), 'utf8');
}

main().catch((e) => { console.error(e); process.exit(1); });
