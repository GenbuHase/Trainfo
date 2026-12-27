// Wave 1 の要修正7路線（straightFallback=1, missingCoords=1, 福井駅ヒゲ線, 富山環状線）を再構築するスクリプト
const path = require('path');
const fs = require('fs');
const { fetchAreaRailways } = require('./osmFetcher.cjs');
const { indexOsmElements, buildRailGraph } = require('./geometryBuilder.cjs');
const { buildSingleLine } = require('./waveRunner.cjs');
const { buildCircularFromYahooCache } = require('./buildCircularTimetable.cjs');
const { WAVE1_PART1_SPECS } = require('./specs_wave1_hokuriku.cjs');
const { WAVE1_PART2_SPECS } = require('./specs_wave1_hokuriku_toyama.cjs');

const TARGETS = new Set([
  'jr_johana',
  'jr_himi',
  'ir_ishikawa',
  'echizen_mikuni_awara',
  'toyama_chitetsu_toyamako',
  'fukui_fukubu',
  'toyama_chitetsu_loop',
]);

const GEOM_ONLY = new Set(['jr_johana', 'jr_himi', 'ir_ishikawa']);

async function main() {
  const allSpecs = [...WAVE1_PART1_SPECS, ...WAVE1_PART2_SPECS].filter((s) => TARGETS.has(s.lineId));
  const results = [];

  for (const spec of allSpecs) {
    console.log(`\n=== [Fix Wave 1] ${spec.lineId} (${spec.name}) ===`);
    const osmData = await fetchAreaRailways(`wave1_${spec.lineId}`, spec.osmBbox);
    const osmIndex = indexOsmElements(osmData);
    const mainGraph = buildRailGraph(osmIndex, null, spec.snapGapMeters || 50);
    const fallbackGraph = buildRailGraph(
      osmIndex,
      (w) => w.tags?.railway && /^(rail|light_rail|subway|tram|monorail|funicular|narrow_gauge|preserved)$/.test(w.tags.railway),
      spec.snapGapMeters || 60
    );
    const res = await buildSingleLine(spec, osmIndex, mainGraph, fallbackGraph, {
      skipYahooImport: GEOM_ONLY.has(spec.lineId),
      delayMs: 90,
    });
    // 環状線（toyama_chitetsu_loop）で Yahoo! ビルドのトリップ数が極端に少なければキャッシュから復元
    if (spec.lineId === 'toyama_chitetsu_loop' && res.trips < 20) {
      const detailsPath = path.resolve(__dirname, `../cache/yahoo/${spec.lineId}/all_train_details.json`);
      if (fs.existsSync(detailsPath)) {
        const nameToId = {};
        for (const s of spec.stations) nameToId[s.name] = s.id;
        res.trips = buildCircularFromYahooCache(spec.lineId, nameToId, spec.defaultCars || 1);
        res.ok = res.trips > 0;
      }
    }
    console.log(`[RESULT]`, res);
    results.push(res);
  }
  console.table(results);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
