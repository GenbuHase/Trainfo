// 各路線の globalTimetable.json の実停車実績から stations.ts の stoppingTypes を同期するスクリプト
// 使い方: node scripts/honshu/syncStoppingTypesFromTimetable.cjs [lineId1 lineId2 ...]
// 引数省略時は src/data/lines/ 内の trackGeometry.json があり、新規追加された本州路線＋jr_kobe を対象にする
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');
const LINES_DIR = path.join(ROOT, 'src/data/lines');

function loadTrainTypeOrder(lineId) {
  const fp = path.join(LINES_DIR, lineId, 'trainTypes.ts');
  if (!fs.existsSync(fp)) return ['local'];
  const raw = fs.readFileSync(fp, 'utf8');
  // 外部プリセット参照(TOBU_PRESETS等)を評価せず AST でキー順序だけ安全に抽出する
  const sf = ts.createSourceFile('trainTypes.ts', raw, ts.ScriptTarget.ES2020, true);
  const keys = [];
  function visit(node) {
    if (keys.length > 0) return;
    if (ts.isVariableDeclaration(node) && node.initializer && ts.isObjectLiteralExpression(node.initializer)) {
      for (const prop of node.initializer.properties) {
        if (ts.isPropertyAssignment(prop)) {
          keys.push(prop.name.getText(sf).replace(/['"]/g, ''));
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return keys.length > 0 ? keys : ['local'];
}

function getAllCandidateLineIds() {
  return fs
    .readdirSync(LINES_DIR)
    .filter((d) => fs.statSync(path.join(LINES_DIR, d)).isDirectory())
    .filter((d) => fs.existsSync(path.join(LINES_DIR, d, 'globalTimetable.json')) && fs.existsSync(path.join(LINES_DIR, d, 'stations.ts')))
    .sort();
}

function syncLine(lineId) {
  const gPath = path.join(LINES_DIR, lineId, 'globalTimetable.json');
  const sPath = path.join(LINES_DIR, lineId, 'stations.ts');
  if (!fs.existsSync(gPath) || !fs.existsSync(sPath)) return { lineId, skipped: true, updated: 0 };

  const trips = JSON.parse(fs.readFileSync(gPath, 'utf8'));
  const typeOrder = loadTrainTypeOrder(lineId);
  const stopMap = new Map(); // stationId -> Set<trainType>

  for (const trip of trips) {
    const tType = trip.trainType || 'local';
    for (const st of trip.stops || []) {
      if (st.isPassing) continue;
      if (!stopMap.has(st.stationId)) stopMap.set(st.stationId, new Set());
      stopMap.get(st.stationId).add(tType);
    }
  }

  let raw = fs.readFileSync(sPath, 'utf8');
  let updated = 0;

  // 各駅オブジェクトブロック内の id と stoppingTypes を安全に置換
  // TypeScript のオブジェクトリテラルを AST で走査して範囲置換する
  const sf = ts.createSourceFile('stations.ts', raw, ts.ScriptTarget.ES2020, true);
  const edits = [];

  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      let idVal = null;
      let stoppingProp = null;
      for (const prop of node.properties) {
        if (!ts.isPropertyAssignment(prop)) continue;
        const name = prop.name.getText(sf).replace(/['"]/g, '');
        if (name === 'id' && ts.isStringLiteral(prop.initializer)) {
          idVal = prop.initializer.text;
        } else if (name === 'stoppingTypes' && ts.isArrayLiteralExpression(prop.initializer)) {
          stoppingProp = prop.initializer;
        }
      }
      if (idVal && stoppingProp && stopMap.has(idVal)) {
        const actualSet = stopMap.get(idVal);
        const ordered = [];
        for (const t of typeOrder) {
          if (actualSet.has(t)) ordered.push(t);
        }
        for (const t of actualSet) {
          if (!ordered.includes(t)) ordered.push(t);
        }
        if (ordered.length > 0) {
          const newText = `[${ordered.map((t) => `'${t}'`).join(', ')}]`;
          const oldText = raw.slice(stoppingProp.getStart(sf), stoppingProp.getEnd());
          const oldSet = [...oldText.matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
          const same = oldSet.length === ordered.length && oldSet.every((v, i) => v === ordered[i]);
          if (!same) {
            edits.push({ start: stoppingProp.getStart(sf), end: stoppingProp.getEnd(), text: newText });
            updated++;
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);

  if (edits.length > 0) {
    edits.sort((a, b) => b.start - a.start);
    for (const e of edits) {
      raw = raw.slice(0, e.start) + e.text + raw.slice(e.end);
    }
    // 書き換え後の構文確認
    const diag = ts.transpileModule(raw, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
      reportDiagnostics: true,
    });
    if (diag.diagnostics && diag.diagnostics.some((d) => d.category === ts.DiagnosticCategory.Error)) {
      throw new Error(`${lineId}: stoppingTypes 更新後のTS構文エラー`);
    }
    fs.writeFileSync(sPath, raw, 'utf8');
  }

  return { lineId, updated, stationsWithStops: stopMap.size, trips: trips.length };
}

function main() {
  const args = process.argv.slice(2);
  const lineIds = args.length > 0 ? args : getAllCandidateLineIds();
  let totalUpdated = 0;
  let touchedLines = 0;

  for (const id of lineIds) {
    const res = syncLine(id);
    if (res.updated > 0) {
      touchedLines++;
      totalUpdated += res.updated;
      console.log(`[STOPPING SYNC] ${id}: ${res.updated} 駅更新 (trips=${res.trips})`);
    }
  }
  console.log(`stoppingTypes 同期完了: 対象=${lineIds.length}路線, 変更=${touchedLines}路線, 更新駅数=${totalUpdated}`);
}

if (require.main === module) {
  main();
}

module.exports = { syncLine };
