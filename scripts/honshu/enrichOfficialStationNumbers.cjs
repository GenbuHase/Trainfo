// 公式駅ナンバリング制定路線のみに stationNumber を付与し、
// Badges.tsx の LINE_STATION_BADGE_COLORS を自動同期するスクリプト（PLAYBOOK 第33条厳守）
//
// ※ 未制定路線（JR西日本北陸ローカル4線・中国エリアJR在来線・ハピライン・IRいしかわ・あいの風・のと・
//   地鉄鉄道3線・万葉線・黒部峡谷・大井川・天浜・明知・長良川・樽見・養老・三岐・伊勢・伊賀・四日市あすなろう・
//   豊橋鉄道渥美線・北条・近江・信楽・和歌山電鐵・紀州・智頭急行・若桜・一畑・水島・井原・錦川・アストラムライン・
//   ケーブルカー等）には絶対に stationNumber を付与しない。
//
// 使い方: node scripts/honshu/enrichOfficialStationNumbers.cjs [lineId1 lineId2 ...]
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');
const LINES_DIR = path.join(ROOT, 'src/data/lines');
const BADGES_PATH = path.join(ROOT, 'src/components/Common/Badges.tsx');

// 色を少し暗くするヘルパー（numColor 用）
function darkenHex(hex, factor = 0.72) {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return '#334155';
  const r = Math.round(parseInt(hex.slice(1, 3), 16) * factor);
  const g = Math.round(parseInt(hex.slice(3, 5), 16) * factor);
  const b = Math.round(parseInt(hex.slice(5, 7), 16) * factor);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// 連番マップ生成ヘルパー: prefix + padDigits 桁の番号を stationNames 順に割当
function seqMap(prefix, names, start = 1, pad = 2, sep = '') {
  const map = {};
  names.forEach((n, idx) => {
    map[n] = `${prefix}${sep}${String(start + idx).padStart(pad, '0')}`;
  });
  return map;
}

// 公式駅ナンバリング辞書（Wave 0〜Wave 6 の公式制定路線を登録）
// 値形式: { color?: '#xxxxxx', numbers: Record<stationName, officialStationNumber> }
const OFFICIAL_NUMBER_DEFS = {
  // === Wave 0 ===
  // jr_kobe, jr_hanwa_hagoromo は既存設定済（明示確認用）
  jr_kobe: {
    color: '#0072bc',
    numbers: seqMap('JR-A', [
      '大阪', '塚本', '尼崎', '立花', '甲子園口', '西宮', 'さくら夙川', '芦屋', '甲南山手', '摂津本山',
      '住吉', '六甲道', '摩耶', '灘', '三ノ宮', '元町', '神戸', '兵庫', '新長田', '鷹取',
      '須磨海浜公園', '須磨', '塩屋', '垂水', '舞子', '朝霧', '明石', '西明石', '大久保', '魚住',
      '土山', '東加古川', '加古川', '宝殿', '曽根', 'ひめじ別所', '御着', '東姫路', '姫路',
    ], 47, 2),
  },
  jr_hanwa_hagoromo: {
    color: '#f39800',
    numbers: { '鳳': 'JR-R33' }, // 東羽衣は公式駅番号未設定
  },

  // === Wave 1 (北陸) ===
  // 富山軌道線（公式 C01〜C22、都心線 C23〜C25、富山港線 C26〜C39）
  toyama_chitetsu_tram: {
    color: '#0073bc',
    numbers: {
      '南富山駅前': 'C01', '大町': 'C02', '堀川小泉': 'C03', '小泉町': 'C04', '西中野': 'C05',
      '広貫堂前': 'C06', '上本町': 'C07', '西町': 'C08', '荒町': 'C09', '桜橋': 'C10',
      '電気ビル前': 'C11', '地鉄ビル前': 'C12', '富山駅': 'C15', '新富町': 'C16', '県庁前': 'C17',
      '丸の内': 'C18', '諏訪川原': 'C19', '安野屋': 'C20', 'トヨタモビリティ富山Gスクエア五福前': 'C21', '富山大学前': 'C22',
    },
  },
  toyama_chitetsu_loop: {
    color: '#00a0e9',
    numbers: {
      '富山駅': 'C15', '新富町': 'C16', '県庁前': 'C17', '丸の内': 'C18',
      '国際会議場前': 'C23', '大手モール': 'C24', 'グランドプラザ前': 'C25',
      '西町': 'C08', '荒町': 'C09', '桜橋': 'C10', '電気ビル前': 'C11', '地鉄ビル前': 'C12',
    },
  },
  toyama_chitetsu_toyamako: {
    color: '#00a960',
    numbers: {
      '富山駅': 'C15',
      'オークスカナルパークホテル富山前': 'C26', 'インテック本社前': 'C27', '龍谷富山高校前': 'C28',
      '奥田中学校前': 'C29', '下奥井': 'C30', '粟島': 'C31', '越中中島': 'C32',
      '城川原': 'C33', '犬島新町': 'C34', '蓮町': 'C35', '萩浦小学校前': 'C36',
      '東岩瀬': 'C37', '競輪場前': 'C38', '岩瀬浜': 'C39',
    },
  },
  // 福井鉄道福武線（公式 F0〜F24）
  fukui_fukubu: {
    color: '#0073bc',
    numbers: {
      'たけふ新': 'F0', '北府': 'F1', 'スポーツ公園': 'F2', '家久': 'F3', 'サンドーム西': 'F4',
      '西鯖江': 'F5', '西山公園': 'F6', '水落': 'F7', '神明': 'F8', '鳥羽中': 'F9',
      '三十八社': 'F10', '泰澄の里': 'F11', '浅水': 'F12', 'ハーモニーホール': 'F13', '清明': 'F14',
      '江端': 'F15', 'ベル前': 'F16', '花堂': 'F17', '赤十字前': 'F18', '商工会議所前': 'F19',
      '足羽山公園口': 'F20', '福井城址大名町': 'F21', '福井駅': 'F22', '仁愛女子高校': 'F23', '田原町': 'F24',
    },
  },
  // えちぜん鉄道勝山永平寺線（公式 E1〜E23）
  echizen_katsuyama_eiheiji: {
    color: '#0073bc',
    numbers: seqMap('E', [
      '福井', '新福井', '福井口', '越前開発', '越前新保', '追分口', '東藤島', '越前島橋',
      '観音町', '松岡', '志比堺', '永平寺口', '下志比', '光明寺', '轟', '越前野中',
      '山王', '越前竹原', '小舟渡', '保田', '発坂', '比島', '勝山',
    ], 1, 1),
  },
  // えちぜん鉄道三国芦原線（公式 E3, E24〜E44 ※仁愛グランド前は臨時駅で駅番号未設定）
  echizen_mikuni_awara: {
    color: '#0073bc',
    numbers: {
      '福井口': 'E3',
      ...seqMap('E', [
        'まつもと町屋', '西別院', '田原町', '福大前西福井', '日華化学前', '八ツ島', '新田塚', '中角',
      ], 24, 2),
      ...seqMap('E', [
        '鷲塚針原', '太郎丸エンゼルランド', '西春江ハートピア', '西長田ゆりの里', '下兵庫こうふく', '大関',
        '本荘', '番田', 'あわら湯のまち', '水居', '三国神社', '三国', '三国港',
      ], 32, 2),
    },
  },

  // === Wave 2 (東海) ===
  nagoya_higashiyama: {
    color: '#fab123',
    numbers: seqMap('H', [
      '高畑', '八田', '岩塚', '中村公園', '中村日赤', '本陣', '亀島', '名古屋', '伏見', '栄',
      '新栄町', '千種', '今池', '池下', '覚王山', '本山', '東山公園', '星ヶ丘', '一社', '上社',
      '本郷', '藤が丘',
    ], 1, 2),
  },
  nagoya_meijo: {
    color: '#8f76d6',
    numbers: seqMap('M', [
      '金山', '東別院', '上前津', '矢場町', '栄', '久屋大通', '名古屋城', '名城公園', '黒川', '志賀本通',
      '平安通', '大曽根', 'ナゴヤドーム前矢田', '砂田橋', '茶屋ヶ坂', '自由ヶ丘', '本山', '名古屋大学', '八事日赤',
      '八事', '総合リハビリセンター', '瑞穂運動場東', '新瑞橋', '妙音通', '堀田', '熱田神宮伝馬町', '熱田神宮西', '西高蔵',
    ], 1, 2),
  },
  nagoya_meiko: {
    color: '#8f76d6',
    numbers: seqMap('E', ['金山', '日比野', '六番町', '東海通', '港区役所', '築地口', '名古屋港'], 1, 2),
  },
  nagoya_tsurumai: {
    color: '#009bbf',
    numbers: seqMap('T', [
      '上小田井', '庄内緑地公園', '庄内通', '浄心', '浅間町', '丸の内', '伏見', '大須観音', '上前津', '鶴舞',
      '荒畑', '御器所', '川名', 'いりなか', '八事', '塩釜口', '植田', '原', '平針', '赤池',
    ], 1, 2),
  },
  nagoya_sakuradori: {
    color: '#c9242f',
    numbers: seqMap('S', [
      '太閤通', '名古屋', '国際センター', '丸の内', '久屋大通', '高岳', '車道', '今池', '吹上', '御器所',
      '桜山', '瑞穂区役所', '瑞穂運動場西', '新瑞橋', '桜本町', '鶴里', '野並', '鳴子北', '相生山', '神沢', '徳重',
    ], 1, 2),
  },
  nagoya_kamiiida: {
    color: '#ee86a7',
    numbers: { '上飯田': 'K01', '平安通': 'K02' },
  },
  aonami: {
    color: '#00418e',
    numbers: seqMap('AN', [
      '名古屋', 'ささしまライブ', '小本', '荒子', '南荒子', '中島', '港北', '荒子川公園', '稲永', '野跡', '金城ふ頭',
    ], 1, 2),
  },
  linimo: {
    color: '#0073bc',
    numbers: seqMap('L', [
      '藤が丘', 'はなみずき通', '杁ヶ池公園', '長久手古戦場', '芸大通', '公園西', '愛・地球博記念公園', '陶磁資料館南', '八草',
    ], 1, 2),
  },
  shizutetsu: {
    color: '#e60012',
    numbers: seqMap('S', [
      '新静岡', '日吉町', '音羽町', '春日町', '柚木', '長沼', '古庄', '県総合運動場', '県立美術館前', '草薙',
      '御門台', '狐ヶ崎', '桜橋', '入江岡', '新清水',
    ], 1, 2),
  },
  gakunan: {
    color: '#e65100',
    numbers: seqMap('GD', [
      '吉原', 'ジヤトコ前', '吉原本町', '本吉原', '岳南原田', '比奈', '岳南富士岡', '須津', '神谷', '岳南江尾',
    ], 1, 2),
  },
  aichi_loop: {
    color: '#00a040',
    numbers: seqMap('', [
      '岡崎', '六名', '中岡崎', '北岡崎', '大門', '北野桝塚', '三河上郷', '永覚', '末野原', '三河豊田',
      '新上挙母', '新豊田', '愛環梅坪', '四郷', '貝津', '保見', '篠原', '八草', '山口', '瀬戸口', '瀬戸市', '中水野', '高蔵寺',
    ], 1, 2),
  },
  entetsu: {
    color: '#d32f2f',
    numbers: seqMap('', [
      '新浜松', '第一通り', '遠州病院', '八幡', '助信', '曳馬', '上島', '自動車学校前', 'さぎの宮', '積志',
      '遠州西ヶ崎', '遠州小松', '浜北', '美薗中央公園', '遠州小林', '遠州芝本', '遠州岩水寺', '西鹿島',
    ], 1, 2),
  },
  ...require('./officialStationNumbersWave34.cjs').WAVE3_4_OFFICIAL_NUMBERS,
  ...require('./officialStationNumbersWave56.cjs').WAVE5_6_OFFICIAL_NUMBERS,
  ...require('./officialStationNumbersKintetsuHiroden.cjs').KINTETSU_HIRODEN_OFFICIAL_NUMBERS,
};

function normName(s) {
  return (s || '').replace(/\s+/g, '').replace(/ヶ/g, 'ケ').trim();
}

function applyNumbersToLine(lineId, def) {
  const sPath = path.join(LINES_DIR, lineId, 'stations.ts');
  if (!fs.existsSync(sPath)) return { lineId, skipped: true, updated: 0 };

  const numLookup = new Map();
  for (const [name, num] of Object.entries(def.numbers)) {
    numLookup.set(normName(name), num);
  }

  let raw = fs.readFileSync(sPath, 'utf8');
  const sf = ts.createSourceFile('stations.ts', raw, ts.ScriptTarget.ES2020, true);
  const edits = [];
  let updated = 0;

  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      let nameVal = null;
      let idProp = null;
      let snProp = null;
      for (const p of node.properties) {
        if (!ts.isPropertyAssignment(p)) continue;
        const k = p.name.getText(sf).replace(/['"]/g, '');
        if (k === 'name' && ts.isStringLiteral(p.initializer)) nameVal = p.initializer.text;
        else if (k === 'id') idProp = p;
        else if (k === 'stationNumber') snProp = p;
      }
      if (nameVal && idProp) {
        const official = numLookup.get(normName(nameVal));
        if (official) {
          if (snProp) {
            const cur = ts.isStringLiteral(snProp.initializer) ? snProp.initializer.text : '';
            if (cur !== official) {
              edits.push({ start: snProp.initializer.getStart(sf), end: snProp.initializer.getEnd(), text: `'${official}'` });
              updated++;
            }
          } else {
            // id プロパティの直後に stationNumber を挿入
            const insertPos = idProp.getEnd();
            const isDoubleQuote = raw[idProp.initializer.getStart(sf)] === '"';
            const snippet = isDoubleQuote
              ? `,\n    "stationNumber": "${official}"`
              : `,\n    stationNumber: '${official}'`;
            edits.push({ start: insertPos, end: insertPos, text: snippet });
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
    const diag = ts.transpileModule(raw, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
      reportDiagnostics: true,
    });
    if (diag.diagnostics && diag.diagnostics.some((d) => d.category === ts.DiagnosticCategory.Error)) {
      throw new Error(`${lineId}: stationNumber 更新後のTS構文エラー`);
    }
    fs.writeFileSync(sPath, raw, 'utf8');
  }

  return { lineId, updated };
}

function syncBadgesTsx() {
  let raw = fs.readFileSync(BADGES_PATH, 'utf8');
  const match = raw.match(/(const LINE_STATION_BADGE_COLORS: Partial<Record<string, StationBadgeColor>> = \{)([\s\S]*?)(\r?\n\};)/);
  if (!match) throw new Error('Badges.tsx に LINE_STATION_BADGE_COLORS が見つかりません');

  const existingKeys = new Set([...match[2].matchAll(/^\s*([a-z0-9_]+)\s*:/gm)].map((m) => m[1]));
  const toAdd = [];

  for (const [lineId, def] of Object.entries(OFFICIAL_NUMBER_DEFS)) {
    if (existingKeys.has(lineId)) continue;
    // 実在する路線のみ登録
    if (!fs.existsSync(path.join(LINES_DIR, lineId, 'stations.ts'))) continue;
    const color = def.color || '#0072bc';
    const numColor = darkenHex(color, 0.72);
    toAdd.push(`  ${lineId}: { borderColor: '${color}', prefixColor: '${color}', numColor: '${numColor}' },`);
  }

  if (toAdd.length > 0) {
    const newBody = match[2].replace(/\s*$/, '') + '\n' + toAdd.join('\n');
    raw = raw.replace(match[0], `${match[1]}${newBody}${match[3]}`);
    fs.writeFileSync(BADGES_PATH, raw, 'utf8');
  }
  return toAdd.length;
}

function main() {
  const args = process.argv.slice(2);
  const targets = args.length > 0 ? args.filter((id) => OFFICIAL_NUMBER_DEFS[id]) : Object.keys(OFFICIAL_NUMBER_DEFS);
  let totalUpdated = 0;

  for (const lineId of targets) {
    const res = applyNumbersToLine(lineId, OFFICIAL_NUMBER_DEFS[lineId]);
    if (res.updated > 0) {
      totalUpdated += res.updated;
      console.log(`[ST NUM] ${lineId}: ${res.updated} 駅に公式駅番号を設定`);
    }
  }
  const badgeAdded = syncBadgesTsx();
  console.log(`公式駅ナンバリング同期完了: 対象=${targets.length}路線, 更新=${totalUpdated}駅, Badges.tsx追加=${badgeAdded}路線`);
}

if (require.main === module) {
  main();
}

module.exports = { OFFICIAL_NUMBER_DEFS, seqMap, applyNumbersToLine, syncBadgesTsx };
