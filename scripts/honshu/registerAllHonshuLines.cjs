// 本州全路線マスター（linesRegistry.ts / types/index.ts）自動同期スクリプト（PLAYBOOK 第37条 系統順整列対応）
// ※ 実装済み（src/data/lines/<lineId>/index.ts, globalTimetable.json, trackGeometry.json が存在する）路線のみ安全に登録する
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const LINES_DIR = path.join(ROOT, 'src/data/lines');

// 系統・地理的順序（PLAYBOOK 第37条準拠）の事業者定義
const HONSHU_OPERATORS_BY_AREA = {
  kanto: [
    'JR東日本', '東京メトロ', '東京都交通局', '東武鉄道', '西武鉄道', '京王電鉄', '京成電鉄',
    '京浜急行電鉄', '小田急電鉄', '東急電鉄', '横浜高速鉄道', '相模鉄道', '埼玉高速鉄道',
    '東葉高速鉄道', '横浜市交通局', '首都圏新都市鉄道', '東京臨海高速鉄道', '東京モノレール',
    'ゆりかもめ', '多摩都市モノレール', '千葉都市モノレール', '湘南モノレール', '埼玉新都市交通',
    '横浜シーサイドライン', '舞浜リゾートライン', '宇都宮ライトレール', '北総鉄道', '芝山鉄道',
    '秩父鉄道', '関東鉄道', '流鉄', '銚子電気鉄道', '小湊鉄道', 'いすみ鉄道', '山万', '江ノ島電鉄',
    '小田急箱根', '伊豆箱根鉄道', 'わたらせ渓谷鐵道', '上信電鉄', '上毛電気鉄道', '真岡鐵道',
    '鹿島臨海鉄道', 'ひたちなか海浜鉄道', '筑波観光鉄道', '高尾登山電鉄', '御岳登山鉄道', '大山観光電鉄',
  ],
  koshinetsu: [
    'JR東日本', 'JR西日本', '富士山麓電気鉄道', '北越急行', 'えちごトキめき鉄道', 'しなの鉄道',
    '長野電鉄', 'アルピコ交通', '上田電鉄',
  ],
  tohoku: [
    'JR北海道', 'JR東日本', '仙台空港鉄道', '仙台市交通局', '阿武隈急行', '福島交通', '山形鉄道',
    '野岩鉄道', '会津鉄道', '三陸鉄道', 'IGRいわて銀河鉄道', '青い森鉄道', '由利高原鉄道',
    '秋田内陸縦貫鉄道', '弘南鉄道', '津軽鉄道', '青函トンネル記念館',
  ],
  hokuriku: [
    'JR西日本', 'ハピラインふくい', 'IRいしかわ鉄道', 'あいの風とやま鉄道', 'のと鉄道',
    '富山地方鉄道', '万葉線', '黒部峡谷鉄道', '立山黒部貫光', '北陸鉄道', 'えちぜん鉄道', '福井鉄道',
  ],
  tokai: [
    'JR東海', 'JR東日本', 'JR東海交通事業', '名古屋鉄道', '近畿日本鉄道', '名古屋市交通局',
    '名古屋臨海高速鉄道', '愛知高速交通', '名古屋ガイドウェイバス', '愛知環状鉄道', '豊橋鉄道',
    '伊豆急行', '伊豆箱根鉄道', '十国峠', '岳南電車', '静岡鉄道', '大井川鐵道', '遠州鉄道',
    '天竜浜名湖鉄道', '明知鉄道', '長良川鉄道', '樽見鉄道', '養老鉄道', '伊勢鉄道', '三岐鉄道',
    '四日市あすなろう鉄道', '伊賀鉄道',
  ],
  kansai: [
    'JR西日本', '近畿日本鉄道', '阪急電鉄', '阪神電気鉄道', '京阪電気鉄道', '南海電気鉄道',
    'Osaka Metro', '京都市交通局', '神戸市交通局', '北大阪急行電鉄', '大阪モノレール',
    '神戸新交通', '阪堺電気軌道', '水間鉄道', '山陽電気鉄道', '神戸電鉄', '能勢電鉄', '北条鉄道',
    '京福電気鉄道', '叡山電鉄', '嵯峨野観光鉄道', '京都丹後鉄道', '近江鉄道', '信楽高原鐵道',
    '和歌山電鐵', '紀州鉄道', '比叡山鉄道', '鞍馬寺', '丹後海陸交通', '神戸六甲鉄道', 'こうべ未来都市機構',
  ],
  chugoku: [
    'JR西日本', '智頭急行', '若桜鉄道', '一畑電車', '岡山電気軌道', '水島臨海鉄道', '井原鉄道',
    '広島電鉄', '広島高速交通', '錦川鉄道',
  ],
};

// 会社別タブおよび LINES_REGISTRY の標準順序（第37条: 新幹線→JR各社→エリア別私鉄）
const GLOBAL_OPERATOR_ORDER = [
  'JR北海道', 'JR東日本', 'JR東海', 'JR西日本', 'JR東海交通事業',
  '東京メトロ', '東京都交通局', '東武鉄道', '西武鉄道', '京王電鉄', '京成電鉄',
  '京浜急行電鉄', '小田急電鉄', '東急電鉄', '横浜高速鉄道', '相模鉄道', '埼玉高速鉄道',
  '東葉高速鉄道', '横浜市交通局', '首都圏新都市鉄道', '東京臨海高速鉄道', '東京モノレール',
  'ゆりかもめ', '多摩都市モノレール', '千葉都市モノレール', '湘南モノレール', '埼玉新都市交通',
  '横浜シーサイドライン', '舞浜リゾートライン', '宇都宮ライトレール', '北総鉄道', '芝山鉄道',
  '秩父鉄道', '関東鉄道', '流鉄', '銚子電気鉄道', '小湊鉄道', 'いすみ鉄道', '山万', '江ノ島電鉄',
  '小田急箱根', '伊豆箱根鉄道', 'わたらせ渓谷鐵道', '上信電鉄', '上毛電気鉄道', '真岡鐵道',
  '鹿島臨海鉄道', 'ひたちなか海浜鉄道', '筑波観光鉄道', '高尾登山電鉄', '御岳登山鉄道', '大山観光電鉄',
  '富士山麓電気鉄道', '伊豆急行', '十国峠',
  '北越急行', 'えちごトキめき鉄道', 'しなの鉄道', '長野電鉄', 'アルピコ交通', '上田電鉄',
  '仙台空港鉄道', '仙台市交通局', '阿武隈急行', '福島交通', '山形鉄道', '野岩鉄道', '会津鉄道',
  '三陸鉄道', 'IGRいわて銀河鉄道', '青い森鉄道', '由利高原鉄道', '秋田内陸縦貫鉄道',
  '弘南鉄道', '津軽鉄道', '青函トンネル記念館',
  'ハピラインふくい', 'IRいしかわ鉄道', 'あいの風とやま鉄道', 'のと鉄道',
  '富山地方鉄道', '万葉線', '黒部峡谷鉄道', '立山黒部貫光', '北陸鉄道', 'えちぜん鉄道', '福井鉄道',
  '名古屋鉄道', '名古屋市交通局', '名古屋臨海高速鉄道', '愛知高速交通', '名古屋ガイドウェイバス',
  '愛知環状鉄道', '豊橋鉄道', '岳南電車', '静岡鉄道', '大井川鐵道', '遠州鉄道', '天竜浜名湖鉄道',
  '明知鉄道', '長良川鉄道', '樽見鉄道', '養老鉄道', '伊勢鉄道', '三岐鉄道', '四日市あすなろう鉄道', '伊賀鉄道',
  '近畿日本鉄道', '阪急電鉄', '阪神電気鉄道', '京阪電気鉄道', '南海電気鉄道',
  'Osaka Metro', '京都市交通局', '神戸市交通局', '北大阪急行電鉄', '大阪モノレール',
  '神戸新交通', '阪堺電気軌道', '水間鉄道', '山陽電気鉄道', '神戸電鉄', '能勢電鉄', '北条鉄道',
  '京福電気鉄道', '叡山電鉄', '嵯峨野観光鉄道', '京都丹後鉄道', '近江鉄道', '信楽高原鐵道',
  '和歌山電鐵', '紀州鉄道', '比叡山鉄道', '鞍馬寺', '丹後海陸交通', '神戸六甲鉄道', 'こうべ未来都市機構',
  '智頭急行', '若桜鉄道', '一畑電車', '岡山電気軌道', '水島臨海鉄道', '井原鉄道',
  '広島電鉄', '広島高速交通', '錦川鉄道',
];

// 新幹線の公式系統順
const SHINKANSEN_ORDER = [
  'jr_tokaido_shinkansen',
  'jr_sanyo_shinkansen',
  'jr_tohoku_shinkansen',
  'jr_hokkaido_shinkansen',
  'jr_joetsu_shinkansen',
  'jr_hokuriku_shinkansen',
  'jr_yamagata_shinkansen',
  'jr_akita_shinkansen',
];

const ADJACENT_ALIASES = {
  '大鰐': ['大鰐温泉'], '大鰐温泉': ['大鰐'],
  '津軽五所川原': ['五所川原'], '五所川原': ['津軽五所川原'],
  '鷹巣': ['鷹ノ巣'], '鷹ノ巣': ['鷹巣'],
  '大阪': ['梅田', '大阪梅田', '東梅田', '西梅田'],
  '梅田': ['大阪', '大阪梅田', '東梅田', '西梅田'],
  '大阪梅田': ['大阪', '梅田', '東梅田', '西梅田'],
  '東梅田': ['大阪', '梅田', '大阪梅田', '西梅田'],
  '西梅田': ['大阪', '梅田', '大阪梅田', '東梅田'],
  '三ノ宮': ['神戸三宮', '三宮', '三宮・花時計前'],
  '神戸三宮': ['三ノ宮', '三宮', '三宮・花時計前'],
  '三宮': ['三ノ宮', '神戸三宮', '三宮・花時計前'],
  '三宮・花時計前': ['三ノ宮', '神戸三宮', '三宮'],
  '難波': ['大阪難波', 'なんば', 'JR難波', '近鉄日本橋'],
  '大阪難波': ['難波', 'なんば', 'JR難波'],
  'なんば': ['難波', '大阪難波', 'JR難波'],
  'JR難波': ['難波', '大阪難波', 'なんば'],
  '天王寺': ['大阪阿部野橋', '天王寺駅前'],
  '大阪阿部野橋': ['天王寺', '天王寺駅前'],
  '天王寺駅前': ['天王寺', '大阪阿部野橋'],
  '名古屋': ['名鉄名古屋', '近鉄名古屋'],
  '名鉄名古屋': ['名古屋', '近鉄名古屋'],
  '近鉄名古屋': ['名古屋', '名鉄名古屋'],
  '岐阜': ['名鉄岐阜'], '名鉄岐阜': ['岐阜'],
  '豊橋': ['新豊橋', '駅前'], '新豊橋': ['豊橋', '駅前'], '駅前': ['豊橋', '新豊橋'],
  '富山': ['電鉄富山', '富山駅'], '電鉄富山': ['富山', '富山駅'], '富山駅': ['富山', '電鉄富山'],
  '高岡': ['高岡駅'], '高岡駅': ['高岡'],
  '金沢': ['北鉄金沢'], '北鉄金沢': ['金沢'],
  '武生': ['たけふ新'], 'たけふ新': ['武生'],
  '静岡': ['新静岡'], '新静岡': ['静岡'],
  '浜松': ['新浜松'], '新浜松': ['浜松'],
  '岡山': ['岡山駅前'], '岡山駅前': ['岡山'],
  '広島': ['広島駅'], '広島駅': ['広島'],
  '横川': ['横川駅'], '横川駅': ['横川'],
  '倉敷': ['倉敷市'], '倉敷市': ['倉敷'],
  '桑名': ['西桑名'], '西桑名': ['桑名'],
  '近鉄四日市': ['あすなろう四日市'], 'あすなろう四日市': ['近鉄四日市'],
  '姫路': ['山陽姫路'], '山陽姫路': ['姫路'],
  '明石': ['山陽明石'], '山陽明石': ['明石'],
  '垂水': ['山陽垂水'], '山陽垂水': ['垂水'],
  '舞子': ['舞子公園'], '舞子公園': ['舞子'],
  '羽衣': ['東羽衣'], '東羽衣': ['羽衣'],
  '三条': ['三条京阪'], '三条京阪': ['三条'],
  '山科': ['京阪山科'], '京阪山科': ['山科'],
  '大津京': ['京阪大津京'], '京阪大津京': ['大津京'],
  '膳所': ['京阪膳所'], '京阪膳所': ['膳所'],
  '石山': ['京阪石山'], '京阪石山': ['石山'],
  '四条': ['烏丸'], '烏丸': ['四条'],
  '新今宮': ['新今宮駅前', '動物園前'], '新今宮駅前': ['新今宮', '動物園前'],
  '宇奈月温泉': ['宇奈月'], '宇奈月': ['宇奈月温泉'],
  '坂本比叡山口': ['ケーブル坂本'], 'ケーブル坂本': ['坂本比叡山口'],
  '八瀬比叡山口': ['ケーブル八瀬'], 'ケーブル八瀬': ['八瀬比叡山口'],
  '出雲市': ['電鉄出雲市'], '電鉄出雲市': ['出雲市'],
  '宮島口': ['広電宮島口'], '広電宮島口': ['宮島口'],
  '西広島': ['広電西広島'], '広電西広島': ['西広島'],
  '五日市': ['広電五日市'], '広電五日市': ['五日市'],
  '王寺': ['新王寺'], '新王寺': ['王寺'],
  '田原本': ['西田原本'], '西田原本': ['田原本'],
  '生駒': ['鳥居前'], '鳥居前': ['生駒'],
  '神戸': ['高速神戸', 'ハーバーランド'], '高速神戸': ['神戸', 'ハーバーランド'],
  '湊川': ['湊川公園'], '湊川公園': ['湊川'],
};

function scanAvailableLines() {
  const dirs = fs.readdirSync(LINES_DIR).filter((d) => fs.statSync(path.join(LINES_DIR, d)).isDirectory()).sort();
  const list = [];
  for (const id of dirs) {
    const idxPath = path.join(LINES_DIR, id, 'index.ts');
    const gPath = path.join(LINES_DIR, id, 'globalTimetable.json');
    const tPath = path.join(LINES_DIR, id, 'trackGeometry.json');
    if (!fs.existsSync(idxPath) || !fs.existsSync(gPath) || !fs.existsSync(tPath)) continue;
    const raw = fs.readFileSync(idxPath, 'utf8');
    const exportMatch = raw.match(/export\s+const\s+([A-Za-z0-9_]+)\s*:/);
    if (!exportMatch) continue;
    const exportName = exportMatch[1];
    const opMatch = raw.match(/operator:\s*['"]([^'"]+)['"]/);
    const areaMatch = raw.match(/area:\s*['"]([^'"]+)['"]/);
    const operator = opMatch ? opMatch[1] : 'その他';
    const area = areaMatch ? areaMatch[1] : null;
    list.push({ id, exportName, operator, area });
  }
  return list;
}

function main() {
  const available = scanAvailableLines();
  const availIds = new Set(available.map((x) => x.id));

  // 1. src/types/index.ts の LineId を同期（既存行を壊さず未登録IDのみ末尾に追加）
  const typesPath = path.join(ROOT, 'src/types/index.ts');
  let typesTxt = fs.readFileSync(typesPath, 'utf8');
  const existingTypeIds = new Set([...typesTxt.matchAll(/^\s*\|\s*'([a-z0-9_]+)'/gm)].map((m) => m[1]));
  const missingTypeIds = available.filter((x) => !existingTypeIds.has(x.id)).map((x) => x.id);
  if (missingTypeIds.length > 0) {
    const addBlock = missingTypeIds.map((id) => `  | '${id}'`).join('\n') + '\n  | (string & {});';
    typesTxt = typesTxt.replace(/\s*\|\s*\(string & \{\}\);/, '\n' + addBlock);
    fs.writeFileSync(typesPath, typesTxt, 'utf8');
  }

  // 2. src/data/linesRegistry.ts を読み、既存 LINES_REGISTRY 順と LINE_AREA_MAP を取得
  const regPath = path.join(ROOT, 'src/data/linesRegistry.ts');
  let regTxt = fs.readFileSync(regPath, 'utf8');

  const alreadyImportedIds = new Set([...regTxt.matchAll(/from\s+['"]\.\/lines\/([a-z0-9_]+)['"]/g)].map((m) => m[1]));
  const newlyAddedCount = available.filter((x) => !alreadyImportedIds.has(x.id)).length;

  // 既存の LINES_REGISTRY 登場順を保持（事業者ブロック内の並びを維持するため）
  const regSectionMatch = regTxt.match(/export const LINES_REGISTRY: Record<string, LineDefinition> = \{([\s\S]*?)\n\};/);
  const existingOrder = new Map();
  if (regSectionMatch) {
    let idx = 0;
    for (const m of regSectionMatch[1].matchAll(/^\s*([a-z0-9_]+)\s*:/gm)) {
      if (!existingOrder.has(m[1])) existingOrder.set(m[1], idx++);
    }
  }

  // 既存の LINE_AREA_MAP を抽出（index.ts に area が無い既存路線の area 定義を厳密に保持）
  const existingAreaMap = new Map();
  const areaSectionMatch = regTxt.match(/export const LINE_AREA_MAP: Record<string, RegionArea> = \{([\s\S]*?)\n\};/);
  if (areaSectionMatch) {
    for (const m of areaSectionMatch[1].matchAll(/^\s*([a-z0-9_]+)\s*:\s*'([a-z]+)'/gm)) {
      existingAreaMap.set(m[1], m[2]);
    }
  }

  // 第37条: 新幹線ブロック → GLOBAL_OPERATOR_ORDER 事業者順 → 同一事業者内は既存出現順 → 新規ID順
  const shinkansenSet = new Set(SHINKANSEN_ORDER);
  const shinkansenLines = SHINKANSEN_ORDER
    .map((id) => available.find((x) => x.id === id))
    .filter(Boolean);
  const nonShinkansen = available.filter((x) => !shinkansenSet.has(x.id));

  const activeOps = new Set(available.map((x) => x.operator));
  const orderedOps = [...GLOBAL_OPERATOR_ORDER.filter((op) => activeOps.has(op))];
  for (const op of activeOps) {
    if (!orderedOps.includes(op)) orderedOps.push(op);
  }

  const orderedLines = [...shinkansenLines];
  const byOp = new Map();
  for (const op of orderedOps) {
    const group = nonShinkansen.filter((x) => x.operator === op);
    group.sort((a, b) => {
      const ia = existingOrder.has(a.id) ? existingOrder.get(a.id) : Number.MAX_SAFE_INTEGER;
      const ib = existingOrder.has(b.id) ? existingOrder.get(b.id) : Number.MAX_SAFE_INTEGER;
      if (ia !== ib) return ia - ib;
      return a.id.localeCompare(b.id);
    });
    if (group.length > 0) {
      byOp.set(op, group);
      orderedLines.push(...group);
    }
  }

  // import 群を系統順で再構築（改行コードは LF に統一）
  const importBlock = orderedLines
    .map((x) => `import { ${x.exportName} } from './lines/${x.id}';`)
    .join('\n');
  regTxt = regTxt.replace(
    /(import type \{ LineDefinition[\s\S]*?;\r?\n)([\s\S]*?)(\r?\n+(?:\/\/ 登録路線マップ|export const LINES_REGISTRY))/,
    `$1${importBlock}\n\n\n$3`
  );

  // LINES_REGISTRY を系統順・事業者見出し付きで再構築
  const regLines = ['export const LINES_REGISTRY: Record<string, LineDefinition> = {'];
  if (shinkansenLines.length > 0) {
    regLines.push('  // === 新幹線 ===');
    for (const x of shinkansenLines) {
      regLines.push(`  ${x.id}: ${x.exportName},`);
    }
  }
  for (const op of orderedOps) {
    const group = byOp.get(op);
    if (!group || group.length === 0) continue;
    regLines.push('');
    regLines.push(`  // === ${op} ===`);
    for (const x of group) {
      regLines.push(`  ${x.id}: ${x.exportName},`);
    }
  }
  regLines.push('};');
  regTxt = regTxt.replace(
    /export const LINES_REGISTRY: Record<string, LineDefinition> = \{[\s\S]*?\n\};/,
    regLines.join('\n')
  );

  // OPERATOR_DISPLAY_ORDER を最新化
  const opBlock = `export const OPERATOR_DISPLAY_ORDER = [\n${orderedOps.map((o) => `  '${o}',`).join('\n')}\n];`;
  regTxt = regTxt.replace(/export const OPERATOR_DISPLAY_ORDER = \[[\s\S]*?\];/, opBlock);

  // LINE_AREA_MAP を系統順で再構築（既存移管・新規 area の両方を完全保持）
  const areaLines = ['export const LINE_AREA_MAP: Record<string, RegionArea> = {'];
  for (const x of orderedLines) {
    const area = existingAreaMap.get(x.id) || x.area;
    if (area) {
      areaLines.push(`  ${x.id}: '${area}',`);
    }
  }
  areaLines.push('};');
  regTxt = regTxt.replace(
    /export const LINE_AREA_MAP: Record<string, RegionArea> = \{[\s\S]*?\n\};/,
    areaLines.join('\n')
  );

  // AREA_OPERATOR_ORDER を最新化
  const areaOpBlockLines = ['export const AREA_OPERATOR_ORDER: Record<RegionArea, string[]> = {'];
  for (const area of ['kanto', 'koshinetsu', 'tohoku', 'hokuriku', 'tokai', 'kansai', 'chugoku']) {
    const ops = HONSHU_OPERATORS_BY_AREA[area] || [];
    areaOpBlockLines.push(`  ${area}: [`);
    for (const o of ops) {
      if (activeOps.has(o)) areaOpBlockLines.push(`    '${o}',`);
    }
    areaOpBlockLines.push(`  ],`);
  }
  areaOpBlockLines.push('};');
  regTxt = regTxt.replace(/export const AREA_OPERATOR_ORDER: Record<RegionArea, string\[\]> = \{[\s\S]*?\};/, areaOpBlockLines.join('\n'));

  // ADJACENT_STATION_ALIASES を拡充
  const aliasLines = Object.entries(ADJACENT_ALIASES).map(([k, v]) => `  '${k}': [${v.map((s) => `'${s}'`).join(', ')}],`);
  const aliasBlock = `const ADJACENT_STATION_ALIASES: Record<string, string[]> = {\n${aliasLines.join('\n')}\n};`;
  regTxt = regTxt.replace(/const ADJACENT_STATION_ALIASES: Record<string, string\[\]> = \{[\s\S]*?\};/, aliasBlock);

  fs.writeFileSync(regPath, regTxt, 'utf8');
  console.log(`レジストリ同期完了（第37条整列済）: 利用可能路線=${availIds.size}, 新規Type追加=${missingTypeIds.length}, 新規Registry登録=${newlyAddedCount}, 事業者数=${orderedOps.length}`);
}

main();
