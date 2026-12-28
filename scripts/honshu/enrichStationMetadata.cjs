// Yahoo!キャッシュ / 既存駅データ(2km以内) / OSM駅ノード(1.5km以内) から
// stations.ts の空の nameKana / nameEn / address を一括補完するスクリプト
// 使い方: node scripts/honshu/enrichStationMetadata.cjs [lineId1 lineId2 ...]
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');
const LINES_DIR = path.join(ROOT, 'src/data/lines');
const YAHOO_PROBE_DIR = path.join(ROOT, 'scripts/cache/yahoo_probe_honshu');
const OSM_CACHE_DIR = path.join(ROOT, 'scripts/cache/osm_honshu');

function normName(s) {
  return (s || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/〈[^〉]*〉/g, '')
    .replace(/ヶ/g, 'ケ')
    .replace(/ッ/g, 'ツ')
    .replace(/駅$/g, '')
    .replace(/停留場$/g, '')
    .replace(/\s+/g, '')
    .trim();
}

function distMeters(lat1, lng1, lat2, lng2) {
  if (!Number.isFinite(lat1) || !Number.isFinite(lng1) || !Number.isFinite(lat2) || !Number.isFinite(lng2)) {
    return Infinity;
  }
  const dLat = (lat2 - lat1) * 111139;
  const latRad = ((lat1 + lat2) / 2) * (Math.PI / 180);
  const dLng = (lng2 - lng1) * 111139 * Math.cos(latRad);
  return Math.hypot(dLat, dLng);
}

// カタカナ -> ひらがな正規化
function toHiragana(str) {
  if (!str) return '';
  return str
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/\s+/g, '')
    .trim();
}

// 修正ヘボン式ローマ字変換（ひらがな -> 英語表記）
const DIGRAPHS = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', しぇ: 'she',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ちぇ: 'che',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo', じぇ: 'je',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du',
  うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  ヴぁ: 'va', ヴぃ: 'vi', ヴぇ: 've', ヴぉ: 'vo', ヴ: 'vu',
  じ: 'ji',
};

const MONOGRAPHS = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo',
  ゎ: 'wa', ゐ: 'i', ゑ: 'e',
};

function kanaToRomaji(rawKana) {
  const s = toHiragana(rawKana);
  if (!s) return '';
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const two = s.slice(i, i + 2);

    // 促音（っ）
    if (ch === 'っ' && i + 1 < s.length) {
      const nextTwo = s.slice(i + 1, i + 3);
      const nextRom = DIGRAPHS[nextTwo] || MONOGRAPHS[s[i + 1]] || '';
      if (nextRom.startsWith('ch')) out += 't';
      else if (nextRom) out += nextRom[0];
      continue;
    }

    // 長音記号（ー）: 直前母音を繰り返さず省略（駅名表記の慣例）
    if (ch === 'ー') continue;

    // 撥音（ん）: b/m/p の前は m（ヘボン式）
    if (ch === 'ん') {
      const nextTwo = s.slice(i + 1, i + 3);
      const nextRom = DIGRAPHS[nextTwo] || MONOGRAPHS[s[i + 1]] || '';
      if (nextRom && /^[bmp]/.test(nextRom)) out += 'm';
      else out += 'n';
      continue;
    }

    if (DIGRAPHS[two]) {
      out += DIGRAPHS[two];
      i++;
      continue;
    }
    if (MONOGRAPHS[ch]) {
      out += MONOGRAPHS[ch];
      continue;
    }
    if (ch === '・' || ch === '−' || ch === '-') {
      out += '-';
      continue;
    }
    if (/[a-zA-Z0-9]/.test(ch)) {
      out += ch.toLowerCase();
    }
  }
  // よくある長音短縮（oo->o, ou->o, uu->u を抑えすぎず駅名自然に）
  out = out.replace(/ou/g, 'o').replace(/uu/g, 'u');
  // 先頭とハイフン直後を大文字化
  out = out.replace(/(^|[-\s])([a-z])/g, (_, sep, c) => sep + c.toUpperCase());
  return out;
}

// 1. Yahoo! プローブキャッシュのインデックス構築
function buildYahooIndex() {
  const byName = new Map();
  if (!fs.existsSync(YAHOO_PROBE_DIR)) return byName;

  function addEntry(name, yomi, address, coords) {
    if (!name) return;
    const key = normName(name);
    const lat = Array.isArray(coords) ? Number(coords[1]) : null;
    const lng = Array.isArray(coords) ? Number(coords[0]) : null;
    const kana = toHiragana(yomi || '');
    const addr = (address || '').trim();
    if (!kana && !addr) return;
    if (!byName.has(key)) byName.set(key, []);
    byName.get(key).push({ name, kana, addr, lat, lng });
  }

  for (const f of fs.readdirSync(YAHOO_PROBE_DIR)) {
    if (!f.endsWith('.json')) continue;
    let j;
    try {
      j = JSON.parse(fs.readFileSync(path.join(YAHOO_PROBE_DIR, f), 'utf8'));
    } catch {
      continue;
    }
    const pp = j?.nextData?.props?.pageProps;
    if (!pp) continue;
    if (pp.lipFeature) {
      const lf = pp.lipFeature;
      addEntry(lf.Name, lf.Yomi, lf.Address, lf.Geometry?.[0]?.Coordinates);
    }
    if (Array.isArray(pp.stationFeatures)) {
      for (const sf of pp.stationFeatures) {
        addEntry(sf.Name, sf.Yomi, sf.Address, sf.Geometry?.[0]?.Coordinates);
      }
    }
  }
  return byName;
}

// 2. OSM キャッシュから駅タグインデックスを構築
function buildOsmIndex() {
  const byName = new Map();
  if (!fs.existsSync(OSM_CACHE_DIR)) return byName;
  for (const f of fs.readdirSync(OSM_CACHE_DIR)) {
    if (!f.endsWith('.json')) continue;
    let j;
    try {
      j = JSON.parse(fs.readFileSync(path.join(OSM_CACHE_DIR, f), 'utf8'));
    } catch {
      continue;
    }
    for (const el of j.elements || []) {
      if (el.type !== 'node' || !el.tags || !el.tags.name) continue;
      if (!/station|halt|tram_stop/.test(el.tags.railway || '') && !el.tags.public_transport) continue;
      const kana = toHiragana(el.tags['name:ja-Hira'] || el.tags['name:ja_kana'] || '');
      const en = (el.tags['name:en'] || el.tags['name:ja_rm'] || '').trim();
      if (!kana && !en) continue;
      const key = normName(el.tags.name);
      if (!byName.has(key)) byName.set(key, []);
      byName.get(key).push({ name: el.tags.name, kana, en, lat: el.lat, lng: el.lon });
    }
  }
  return byName;
}

// 3. 既存 stations.ts からメタデータインデックスを構築
function buildExistingStationIndex() {
  const byName = new Map();
  const dirs = fs.readdirSync(LINES_DIR).filter((d) => fs.statSync(path.join(LINES_DIR, d)).isDirectory());
  for (const id of dirs) {
    const fp = path.join(LINES_DIR, id, 'stations.ts');
    if (!fs.existsSync(fp)) continue;
    const raw = fs.readFileSync(fp, 'utf8');
    const sf = ts.createSourceFile('stations.ts', raw, ts.ScriptTarget.ES2020, true);
    function visit(node) {
      if (ts.isObjectLiteralExpression(node)) {
        const vals = {};
        for (const p of node.properties) {
          if (!ts.isPropertyAssignment(p)) continue;
          const k = p.name.getText(sf).replace(/['"]/g, '');
          if (ts.isStringLiteral(p.initializer)) vals[k] = p.initializer.text;
          else if (ts.isNumericLiteral(p.initializer)) vals[k] = Number(p.initializer.text);
        }
        if (vals.name && (vals.nameKana || vals.nameEn || vals.address) && Number.isFinite(vals.lat) && Number.isFinite(vals.lng)) {
          const key = normName(vals.name);
          if (!byName.has(key)) byName.set(key, []);
          byName.get(key).push({
            name: vals.name,
            kana: vals.nameKana || '',
            en: vals.nameEn || '',
            addr: vals.address || '',
            lat: vals.lat,
            lng: vals.lng,
          });
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(sf);
  }
  return byName;
}

function findBest(map, name, lat, lng, maxDistM, field) {
  const key = normName(name);
  const cands = map.get(key);
  if (!cands || cands.length === 0) return '';
  let best = '';
  let bestD = Infinity;
  for (const c of cands) {
    if (!c[field]) continue;
    const d = distMeters(lat, lng, c.lat, c.lng);
    if (d <= maxDistM && d < bestD) {
      bestD = d;
      best = c[field];
    }
  }
  return best;
}

function escapeStr(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function enrichLine(lineId, indices) {
  const sPath = path.join(LINES_DIR, lineId, 'stations.ts');
  if (!fs.existsSync(sPath)) return { lineId, skipped: true, updated: 0, emptyKana: 0, emptyEn: 0, emptyAddr: 0 };

  let raw = fs.readFileSync(sPath, 'utf8');
  const sf = ts.createSourceFile('stations.ts', raw, ts.ScriptTarget.ES2020, true);
  const edits = [];
  let updatedStations = 0;
  let emptyKana = 0;
  let emptyEn = 0;
  let emptyAddr = 0;

  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const props = {};
      const nodes = {};
      for (const p of node.properties) {
        if (!ts.isPropertyAssignment(p)) continue;
        const k = p.name.getText(sf).replace(/['"]/g, '');
        nodes[k] = p.initializer;
        if (ts.isStringLiteral(p.initializer)) props[k] = p.initializer.text;
        else if (ts.isNumericLiteral(p.initializer)) props[k] = Number(p.initializer.text);
      }
      if (props.name && nodes.nameKana && nodes.nameEn && nodes.address) {
        const lat = props.lat;
        const lng = props.lng;
        let kana = props.nameKana || '';
        let en = props.nameEn || '';
        let addr = props.address || '';
        let changed = false;

        if (!kana) {
          kana =
            findBest(indices.existing, props.name, lat, lng, 2000, 'kana') ||
            findBest(indices.yahoo, props.name, lat, lng, 2000, 'kana') ||
            findBest(indices.osm, props.name, lat, lng, 1500, 'kana') ||
            '';
          if (kana) {
            edits.push({ start: nodes.nameKana.getStart(sf), end: nodes.nameKana.getEnd(), text: `'${escapeStr(kana)}'` });
            changed = true;
          }
        }
        if (!addr) {
          addr =
            findBest(indices.existing, props.name, lat, lng, 2000, 'addr') ||
            findBest(indices.yahoo, props.name, lat, lng, 2000, 'addr') ||
            '';
          if (addr) {
            edits.push({ start: nodes.address.getStart(sf), end: nodes.address.getEnd(), text: `'${escapeStr(addr)}'` });
            changed = true;
          }
        }
        if (!en) {
          en =
            findBest(indices.existing, props.name, lat, lng, 2000, 'en') ||
            findBest(indices.osm, props.name, lat, lng, 1500, 'en') ||
            (kana ? kanaToRomaji(kana) : '');
          if (en) {
            edits.push({ start: nodes.nameEn.getStart(sf), end: nodes.nameEn.getEnd(), text: `'${escapeStr(en)}'` });
            changed = true;
          }
        }

        if (changed) updatedStations++;
        if (!kana) emptyKana++;
        if (!en) emptyEn++;
        if (!addr) emptyAddr++;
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
    const diag = ts.transpileModule(raw, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
      reportDiagnostics: true,
    });
    if (diag.diagnostics && diag.diagnostics.some((d) => d.category === ts.DiagnosticCategory.Error)) {
      throw new Error(`${lineId}: メタデータ更新後のTS構文エラー`);
    }
    fs.writeFileSync(sPath, raw, 'utf8');
  }

  return { lineId, updatedStations, emptyKana, emptyEn, emptyAddr };
}

function main() {
  const args = process.argv.slice(2);
  const lineIds =
    args.length > 0
      ? args
      : fs
          .readdirSync(LINES_DIR)
          .filter((d) => fs.statSync(path.join(LINES_DIR, d)).isDirectory() && fs.existsSync(path.join(LINES_DIR, d, 'stations.ts')))
          .sort();

  const indices = {
    yahoo: buildYahooIndex(),
    osm: buildOsmIndex(),
    existing: buildExistingStationIndex(),
  };

  let totUpd = 0;
  let totEK = 0;
  let totEE = 0;
  let totEA = 0;
  const incomplete = [];

  for (const id of lineIds) {
    const r = enrichLine(id, indices);
    totUpd += r.updatedStations || 0;
    totEK += r.emptyKana || 0;
    totEE += r.emptyEn || 0;
    totEA += r.emptyAddr || 0;
    if (r.emptyKana > 0 || r.emptyEn > 0) {
      incomplete.push(`${id}(kana:${r.emptyKana},en:${r.emptyEn},addr:${r.emptyAddr})`);
    }
  }

  console.log(`駅メタデータ補完完了: 対象=${lineIds.length}路線, 更新=${totUpd}駅`);
  console.log(`残存空欄: nameKana=${totEK}, nameEn=${totEE}, address=${totEA}`);
  if (incomplete.length > 0) {
    console.log('未補完あり:', incomplete.slice(0, 40).join(', '));
  }
}

if (require.main === module) {
  main();
}

module.exports = { enrichLine, kanaToRomaji, toHiragana };
