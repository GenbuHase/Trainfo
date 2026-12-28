// 全路線の trackGeometry.ts を trackGeometry.json に移行し、index.ts をオンデマンドロード対応へ更新するスクリプト
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ts = require('typescript');

const LINES_DIR = path.resolve(__dirname, '../src/data/lines');

// TypeScript の trackGeometry.ts をトランスパイルして配列データを抽出
function extractSegmentsFromTs(filePath) {
  const rawTs = fs.readFileSync(filePath, 'utf8');
  const sanitizedTs = rawTs.replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, '');
  const jsCode = ts.transpileModule(sanitizedTs, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;

  const sandbox = { exports: {}, require: () => ({}) };
  vm.createContext(sandbox);
  vm.runInContext(jsCode, sandbox);

  for (const key of Object.keys(sandbox.exports)) {
    const val = sandbox.exports[key];
    if (Array.isArray(val)) {
      return val;
    }
  }
  throw new Error(`配列エクスポートが見つかりません: ${filePath}`);
}

function main() {
  const lineDirs = fs
    .readdirSync(LINES_DIR)
    .filter((d) => fs.statSync(path.join(LINES_DIR, d)).isDirectory())
    .sort();

  let migrated = 0;
  let skipped = 0;
  let indexUpdated = 0;
  let totalJsonBytes = 0;

  for (const lineId of lineDirs) {
    const dir = path.join(LINES_DIR, lineId);
    const tsPath = path.join(dir, 'trackGeometry.ts');
    const jsonPath = path.join(dir, 'trackGeometry.json');
    const indexPath = path.join(dir, 'index.ts');

    if (fs.existsSync(tsPath)) {
      const segments = extractSegmentsFromTs(tsPath);
      const jsonStr = JSON.stringify(segments);
      fs.writeFileSync(jsonPath, jsonStr, 'utf8');
      totalJsonBytes += Buffer.byteLength(jsonStr, 'utf8');
      fs.unlinkSync(tsPath);
      migrated++;
    } else if (fs.existsSync(jsonPath)) {
      skipped++;
    } else {
      console.warn(`[WARN] trackGeometry が見つかりません: ${lineId}`);
      continue;
    }

    // index.ts から trackGeometry の import を削除し、trackSegments: [] に置換
    if (fs.existsSync(indexPath)) {
      let idx = fs.readFileSync(indexPath, 'utf8');
      const before = idx;
      // import 行を削除
      idx = idx.replace(/^import\s+\{[^}]+\}\s+from\s+['"]\.\/trackGeometry['"];?\r?\n/gm, '');
      // trackSegments: XXX, を trackSegments: [], に置換
      idx = idx.replace(/trackSegments:\s*[A-Za-z0-9_]+\s*,/g, 'trackSegments: [],');
      if (idx !== before) {
        fs.writeFileSync(indexPath, idx, 'utf8');
        indexUpdated++;
      }
    }
  }

  console.log(`移行完了: migrated=${migrated}, skipped=${skipped}, indexUpdated=${indexUpdated}, jsonSize=${(totalJsonBytes / 1024 / 1024).toFixed(2)} MB`);
}

main();
