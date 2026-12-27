// 本州全路線間の直通運転ペアを駅名から自動解決して connectionsConfig.cjs に安全追加するスクリプト
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ts = require('typescript');

const LINES_DIR = path.resolve(__dirname, '../../src/data/lines');
const CONFIG_PATH = path.resolve(__dirname, '../common/throughLinker/connectionsConfig.cjs');

const stationCache = new Map();
function getStations(lineId) {
  if (stationCache.has(lineId)) return stationCache.get(lineId);
  const fp = path.join(LINES_DIR, lineId, 'stations.ts');
  if (!fs.existsSync(fp)) return [];
  const raw = fs.readFileSync(fp, 'utf8').replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, '');
  const js = ts.transpileModule(raw, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const sandbox = { exports: {}, require: () => ({}) };
  vm.createContext(sandbox);
  vm.runInContext(js, sandbox);
  for (const k of Object.keys(sandbox.exports)) {
    if (Array.isArray(sandbox.exports[k])) {
      stationCache.set(lineId, sandbox.exports[k]);
      return sandbox.exports[k];
    }
  }
  return [];
}

function findStId(lineId, names) {
  const sts = getStations(lineId);
  const arr = Array.isArray(names) ? names : [names];
  for (const n of arr) {
    const found = sts.find((s) => s.name === n);
    if (found) return found.id;
  }
  return null;
}

// [lineA, lineB, stationName(or [stA, stB]), dirA, dirB, maxTimeDiff, note]
// ※ bi=true なら逆方向 (lineB->lineA, flip(dirB)->flip(dirA)) も自動生成
const flip = (d) => (d === 'outbound' ? 'inbound' : 'outbound');

const PAIR_SPECS = [
  // Wave 0
  ['jr_tohoku_shinkansen', 'jr_hokkaido_shinkansen', '新青森', 'outbound', 'outbound', 600, '東北・北海道新幹線直通'],
  ['jr_joetsu_shinkansen', 'jr_gala_yuzawa', '越後湯沢', 'outbound', 'outbound', 600, '上越新幹線・ガーラ湯沢支線直通'],
  ['jr_kobe', 'jr_sanyo_himeji_kamigori', '姫路', 'outbound', 'outbound', 600, 'JR神戸線・山陽本線直通'],
  ['jr_kobe', 'jr_bantan', '姫路', 'outbound', 'outbound', 600, '特急はまかぜ 姫路直通'],
  ['jr_kobe', 'jr_hanwa', '大阪', 'inbound', 'outbound', 600, ''], // 無効ならスキップ
  // Wave 1 北陸
  ['jr_hokuriku_maibara_tsuruga', 'hapi_line_fukui', '敦賀', 'outbound', 'outbound', 600, '北陸本線・ハピラインふくい直通'],
  ['hapi_line_fukui', 'ir_ishikawa', '大聖寺', 'outbound', 'outbound', 600, 'ハピラインふくい・IRいしかわ直通'],
  ['ir_ishikawa', 'ainokaze_toyama', '倶利伽羅', 'outbound', 'outbound', 600, 'IRいしかわ・あいの風とやま直通'],
  ['ainokaze_toyama', 'echigo_tokimeki_nihonkai_hisui', '市振', 'outbound', 'inbound', 600, 'あいの風とやま・日本海ひすい直通'],
  ['ir_ishikawa', 'jr_nanao', '津幡', 'outbound', 'outbound', 600, 'IRいしかわ・JR七尾線直通'],
  ['jr_nanao', 'noto_nanao', '七尾', 'outbound', 'outbound', 600, 'JR七尾線・のと鉄道直通'],
  ['jr_nanao', 'noto_nanao', '和倉温泉', 'outbound', 'outbound', 600, 'JR七尾線・のと鉄道(和倉温泉)直通'],
  ['hapi_line_fukui', 'jr_etsumi_hoku', '越前花堂', 'outbound', 'outbound', 600, 'ハピラインふくい・越美北線直通'],
  ['toyama_chitetsu_main', 'toyama_chitetsu_tateyama', '寺田', 'outbound', 'outbound', 600, '富山地鉄本線・立山線直通'],
  ['toyama_chitetsu_tram', 'toyama_chitetsu_toyamako', '富山駅', 'outbound', 'outbound', 600, '富山軌道線・富山港線南北直通'],
  ['fukui_fukubu', 'echizen_mikuni_awara', '田原町', 'outbound', 'outbound', 600, '福井鉄道・えちぜん鉄道直通'],
  // Wave 2 東海
  ['nagoya_meijo', 'nagoya_meiko', '金山', 'inbound', 'outbound', 480, '名城線・名港線直通'],
  ['jr_kansai_nagoya_kameyama', 'ise_railway', '河原田', 'outbound', 'outbound', 600, '関西本線・伊勢鉄道直通(快速みえ/南紀)'],
  ['ise_railway', 'jr_kisei_kameyama_shingu', '津', 'outbound', 'outbound', 600, '伊勢鉄道・紀勢本線直通(快速みえ/南紀)'],
  ['jr_chuo_west', 'aichi_loop', '高蔵寺', 'outbound', 'inbound', 600, 'JR中央線・愛知環状鉄道直通'],
  ['asunarou_utsube', 'asunarou_hachioji', '日永', 'inbound', 'outbound', 480, 'あすなろう内部線・八王子線直通'],
  // Wave 3 名鉄
  ['nagoya_tsurumai', 'meitetsu_inuyama', '上小田井', 'inbound', 'outbound', 480, '鶴舞線・名鉄犬山線直通'],
  ['nagoya_tsurumai', 'meitetsu_toyota', '赤池', 'outbound', 'outbound', 480, '鶴舞線・名鉄豊田線直通'],
  ['meitetsu_toyota', 'meitetsu_mikawa_yama', '梅坪', 'outbound', 'inbound', 480, '名鉄豊田線・三河線直通'],
  ['nagoya_kamiiida', 'meitetsu_komaki', '上飯田', 'outbound', 'outbound', 480, '上飯田線・名鉄小牧線直通'],
  ['meitetsu_nagoya', 'meitetsu_toyokawa', '国府', 'outbound', 'outbound', 480, '名鉄名古屋本線・豊川線直通'],
  ['meitetsu_nagoya', 'meitetsu_nishio', '新安城', 'outbound', 'outbound', 480, '名鉄名古屋本線・西尾線直通'],
  ['meitetsu_nagoya', 'meitetsu_tokoname', '神宮前', 'inbound', 'outbound', 480, '名鉄名古屋本線・常滑線直通'],
  ['meitetsu_nagoya', 'meitetsu_tokoname', '神宮前', 'outbound', 'outbound', 480, '名鉄名古屋本線(岐阜発)・常滑線直通'],
  ['meitetsu_tokoname', 'meitetsu_airport', '常滑', 'outbound', 'outbound', 480, '名鉄常滑線・空港線直通'],
  ['meitetsu_tokoname', 'meitetsu_kowa', '太田川', 'outbound', 'outbound', 480, '名鉄常滑線・河和線直通'],
  ['meitetsu_kowa', 'meitetsu_chita_new', '富貴', 'outbound', 'outbound', 480, '名鉄河和線・知多新線直通'],
  ['meitetsu_nagoya', 'meitetsu_tsushima', '須ヶ口', 'outbound', 'outbound', 480, '名鉄名古屋本線・津島線直通'],
  ['meitetsu_tsushima', 'meitetsu_bisai', '津島', 'outbound', 'inbound', 480, '名鉄津島線・尾西線直通'],
  ['meitetsu_nagoya', 'meitetsu_inuyama', '東枇杷島', 'outbound', 'outbound', 480, '名鉄名古屋本線・犬山線直通'],
  ['meitetsu_inuyama', 'meitetsu_kakamigahara', '新鵜沼', 'outbound', 'outbound', 480, '名鉄犬山線・各務原線直通'],
  ['meitetsu_inuyama', 'meitetsu_hiromi', '犬山', 'outbound', 'outbound', 480, '名鉄犬山線・広見線直通'],
  ['meitetsu_nagoya', 'meitetsu_takehana', '笠松', 'outbound', 'outbound', 480, '名鉄名古屋本線・竹鼻線直通'],
  ['meitetsu_takehana', 'meitetsu_hashima', '江吉良', 'outbound', 'outbound', 480, '名鉄竹鼻線・羽島線直通'],
  // Wave 4 近畿中小・地下鉄
  ['osaka_metro_midosuji', 'kita_osaka_kyuko', '江坂', 'inbound', 'inbound', 480, '御堂筋線・北大阪急行直通'],
  ['kobe_seishin_yamate', 'kobe_hokushin', '新神戸', 'inbound', 'inbound', 480, '神戸市営西神山手・北神線直通'],
  ['shintetsu_kobe_kosoku', 'shintetsu_arima', '湊川', 'outbound', 'outbound', 480, '神鉄神戸高速・有馬線直通'],
  ['shintetsu_arima', 'shintetsu_sanda', '有馬口', 'outbound', 'outbound', 480, '神鉄有馬線・三田線直通'],
  ['shintetsu_sanda', 'shintetsu_koentoshi', '横山', 'outbound', 'outbound', 480, '神鉄三田線・公園都市線直通'],
  ['shintetsu_arima', 'shintetsu_ao', '鈴蘭台', 'outbound', 'outbound', 480, '神鉄有馬線・粟生線直通'],
  ['noseden_myoken', 'noseden_nissei', '山下', 'outbound', 'outbound', 480, '能勢電鉄妙見・日生線直通'],
  ['eiden_eizan', 'eiden_kurama', '宝ケ池', 'outbound', 'outbound', 480, '叡電叡山・鞍馬線直通'],
  ['hankai_hankai', 'hankai_uemachi', '住吉', 'inbound', 'inbound', 480, '阪堺・上町線直通'],
  ['jr_sanin_sonobe_kinosaki', 'tantetsu_miyafuku', '福知山', 'outbound', 'outbound', 600, 'JR山陰線・京都丹後鉄道(宮福)直通'],
  ['jr_fukuchiyama_north', 'tantetsu_miyafuku', '福知山', 'outbound', 'outbound', 600, 'JR福知山線・京都丹後鉄道直通'],
  ['jr_maizuru', 'tantetsu_miyamai', '西舞鶴', 'outbound', 'outbound', 600, 'JR舞鶴線・宮舞線直通'],
  ['tantetsu_miyafuku', 'tantetsu_miyatoyo', '宮津', 'outbound', 'outbound', 600, '宮福線・宮豊線直通'],
  ['tantetsu_miyamai', 'tantetsu_miyatoyo', '宮津', 'outbound', 'outbound', 600, '宮舞線・宮豊線直通'],
  // Wave 5 関西大手私鉄
  ['hanshin_main', 'hanshin_namba', '尼崎', 'outbound', 'outbound', 480, '阪神本線・なんば線直通'],
  ['hanshin_namba', 'kintetsu_namba', '大阪難波', 'outbound', 'outbound', 480, '阪神なんば線・近鉄難波線直通'],
  ['hanshin_main', 'hanshin_kobe_kosoku', '元町', 'outbound', 'outbound', 480, '阪神本線・神戸高速線直通'],
  ['hanshin_kobe_kosoku', 'sanyo_main', '西代', 'outbound', 'outbound', 480, '阪神神戸高速・山陽電鉄直通'],
  ['hankyu_kobe', 'hankyu_kobe_kosoku', '神戸三宮', 'outbound', 'outbound', 480, '阪急神戸本線・神戸高速線直通'],
  ['hankyu_takarazuka', 'noseden_myoken', '川西能勢口', 'outbound', 'outbound', 480, '阪急宝塚線・能勢電鉄直通'],
  ['hankyu_takarazuka', 'noseden_nissei', '川西能勢口', 'outbound', 'outbound', 480, '阪急宝塚線・能勢電鉄日生線直通'],
  ['osaka_metro_sakaisuji', 'hankyu_senri', '天神橋筋六丁目', 'inbound', 'outbound', 480, '堺筋線・阪急千里線直通'],
  ['hankyu_senri', 'hankyu_kyoto', '淡路', 'outbound', 'outbound', 480, '阪急千里線・京都本線直通'],
  ['osaka_metro_chuo', 'kintetsu_keihanna', '長田', 'outbound', 'outbound', 480, 'Osaka Metro中央線・近鉄けいはんな線直通'],
  ['kyoto_karasuma', 'kintetsu_kyoto', '竹田', 'outbound', 'outbound', 480, '京都市営烏丸線・近鉄京都線直通'],
  ['kintetsu_kyoto', 'kintetsu_kashihara', '大和西大寺', 'outbound', 'outbound', 480, '近鉄京都線・橿原線直通'],
  ['kintetsu_kyoto', 'kintetsu_nara', '大和西大寺', 'outbound', 'outbound', 480, '近鉄京都線・奈良線直通'],
  ['kintetsu_namba', 'kintetsu_osaka', '大阪上本町', 'outbound', 'outbound', 480, '近鉄難波線・大阪線直通'],
  ['kintetsu_osaka', 'kintetsu_nara', '布施', 'outbound', 'outbound', 480, '近鉄大阪線・奈良線直通'],
  ['kintetsu_osaka', 'kintetsu_yamada', '伊勢中川', 'outbound', 'outbound', 480, '近鉄大阪線・山田線直通'],
  ['kintetsu_nagoya', 'kintetsu_yamada', '伊勢中川', 'outbound', 'outbound', 480, '近鉄名古屋線・山田線直通'],
  ['kintetsu_yamada', 'kintetsu_toba', '宇治山田', 'outbound', 'outbound', 480, '近鉄山田線・鳥羽線直通'],
  ['kintetsu_toba', 'kintetsu_shima', '鳥羽', 'outbound', 'outbound', 480, '近鉄鳥羽線・志摩線直通'],
  ['kintetsu_kashihara', 'kintetsu_tenri', '平端', 'outbound', 'outbound', 480, '近鉄橿原線・天理線直通'],
  ['kintetsu_minami_osaka', 'kintetsu_yoshino', '橿原神宮前', 'outbound', 'outbound', 480, '近鉄南大阪線・吉野線直通'],
  ['kintetsu_minami_osaka', 'kintetsu_nagano', '古市', 'outbound', 'outbound', 480, '近鉄南大阪線・長野線直通'],
  ['kintetsu_minami_osaka', 'kintetsu_gose', '尺土', 'outbound', 'outbound', 480, '近鉄南大阪線・御所線直通'],
  ['kyoto_tozai', 'keihan_keishin', '御陵', 'inbound', 'outbound', 480, '京都市営東西線・京阪京津線直通'],
  ['keihan_main', 'keihan_oto', '三条', 'outbound', 'outbound', 480, '京阪本線・鴨東線直通'],
  ['keihan_nakanoshima', 'keihan_main', '天満橋', 'outbound', 'outbound', 480, '京阪中之島線・本線直通'],
  ['nankai_koya', 'nankai_semboku', '中百舌鳥', 'outbound', 'outbound', 480, '南海高野線・泉北線直通'],
  ['nankai_main', 'nankai_airport', '泉佐野', 'outbound', 'outbound', 480, '南海本線・空港線直通'],
  ['nankai_main', 'nankai_wakayamako', '和歌山市', 'outbound', 'outbound', 480, '南海本線・和歌山港線直通'],
  ['nankai_main', 'nankai_kada', '紀ノ川', 'outbound', 'outbound', 480, '南海本線・加太線直通'],
  // Wave 6 中国
  ['jr_sanyo_himeji_kamigori', 'jr_sanyo_kamigori_okayama', '上郡', 'outbound', 'outbound', 600, '山陽本線(姫路～上郡～岡山)直通'],
  ['jr_sanyo_kamigori_okayama', 'jr_sanyo_okayama_itozaki', '岡山', 'outbound', 'outbound', 600, '山陽本線(岡山)直通'],
  ['jr_sanyo_okayama_itozaki', 'jr_sanyo_itozaki_iwakuni', '糸崎', 'outbound', 'outbound', 600, '山陽本線(糸崎)直通'],
  ['jr_sanyo_itozaki_iwakuni', 'jr_sanyo_iwakuni_shimonoseki', '岩国', 'outbound', 'outbound', 600, '山陽本線(岩国)直通'],
  ['jr_ako', 'jr_sanyo_kamigori_okayama', '東岡山', 'outbound', 'outbound', 600, '赤穂線・山陽本線直通'],
  ['jr_uno', 'jr_seto_ohashi', '茶屋町', 'outbound', 'outbound', 600, '宇野線・瀬戸大橋線直通'],
  ['jr_sanyo_himeji_kamigori', 'chizu_express', '上郡', 'outbound', 'outbound', 600, 'スーパーはくと 上郡直通'],
  ['jr_sanyo_kamigori_okayama', 'chizu_express', '上郡', 'inbound', 'outbound', 600, 'スーパーいなば 上郡直通'],
  ['chizu_express', 'jr_inbi', '智頭', 'outbound', 'inbound', 600, '智頭急行・JR因美線直通'],
  ['jr_inbi', 'jr_sanin_tottori_yonago', '鳥取', 'inbound', 'outbound', 600, '因美線・山陰本線直通'],
  ['jr_inbi', 'wakasa_railway', '郡家', 'outbound', 'outbound', 600, '因美線・若桜鉄道直通'],
  ['jr_sanin_sonobe_kinosaki', 'jr_sanin_kinosaki_tottori', '城崎温泉', 'outbound', 'outbound', 600, '山陰本線(城崎温泉)直通'],
  ['jr_sanin_kinosaki_tottori', 'jr_sanin_tottori_yonago', '鳥取', 'outbound', 'outbound', 600, '山陰本線(鳥取)直通'],
  ['jr_sanin_tottori_yonago', 'jr_sanin_yonago_izumoshi', '米子', 'outbound', 'outbound', 600, '山陰本線(米子)直通'],
  ['jr_sanin_yonago_izumoshi', 'jr_sanin_izumoshi_masuda', '出雲市', 'outbound', 'outbound', 600, '山陰本線(出雲市)直通'],
  ['jr_sanin_izumoshi_masuda', 'jr_sanin_masuda_shimonoseki', '益田', 'outbound', 'outbound', 600, '山陰本線(益田)直通'],
  ['jr_sanin_masuda_shimonoseki', 'jr_sanin_senzaki', '長門市', 'outbound', 'outbound', 600, '山陰本線・仙崎支線直通'],
  ['jr_sanyo_okayama_itozaki', 'jr_hakubi', '倉敷', 'outbound', 'outbound', 600, '山陽本線・伯備線直通'],
  ['jr_hakubi', 'jr_sanin_tottori_yonago', '伯耆大山', 'outbound', 'outbound', 600, '伯備線・山陰本線直通(やくも)'],
  ['jr_kishin', 'jr_kishin_west', '上月', 'outbound', 'outbound', 600, '姫新線(上月)直通'],
  ['jr_hakubi', 'ibara_railway', '清音', 'outbound', 'outbound', 600, '伯備線・井原鉄道直通'],
  ['jr_fukuen', 'ibara_railway', '神辺', 'outbound', 'inbound', 600, '福塩線・井原鉄道直通'],
  ['jr_sanyo_itozaki_iwakuni', 'jr_kure', '海田市', 'inbound', 'inbound', 600, '山陽本線・呉線(広島方面)直通'],
  ['jr_sanyo_itozaki_iwakuni', 'jr_kabe', '横川', 'outbound', 'outbound', 600, '山陽本線・可部線(広島方面)直通'],
  ['jr_sanyo_iwakuni_shimonoseki', 'jr_gantoku', '櫛ケ浜', 'inbound', 'inbound', 600, '山陽本線・岩徳線(徳山方面)直通'],
  ['jr_gantoku', 'nishikigawa', '川西', 'inbound', 'outbound', 600, '岩徳線・錦川清流線(岩国方面)直通'],
  ['jr_ube', 'jr_onoda', '居能', 'outbound', 'outbound', 600, '宇部線・小野田線直通'],
];

function main() {
  const existing = require(CONFIG_PATH);
  const existingKeys = new Set(
    existing.connections.map((c) => `${c.lineA}|${c.lineB}|${c.stationA}|${c.stationB}|${c.dirA}|${c.dirB}`)
  );

  let added = 0;
  let skippedMissing = 0;

  for (const [lineA, lineB, stName, dirA, dirB, maxTimeDiff, note] of PAIR_SPECS) {
    if (!note) continue;
    const stAName = Array.isArray(stName) ? stName[0] : stName;
    const stBName = Array.isArray(stName) ? stName[1] : stName;
    const stA = findStId(lineA, stAName);
    const stB = findStId(lineB, stBName);
    if (!stA || !stB) {
      skippedMissing++;
      continue;
    }
    const entries = [
      { name: `${note} (${lineA} -> ${lineB})`, lineA, lineB, stationA: stA, stationB: stB, dirA, dirB, maxTimeDiff },
      { name: `${note} (${lineB} -> ${lineA})`, lineA: lineB, lineB: lineA, stationA: stB, stationB: stA, dirA: flip(dirB), dirB: flip(dirA), maxTimeDiff },
    ];
    for (const e of entries) {
      const k = `${e.lineA}|${e.lineB}|${e.stationA}|${e.stationB}|${e.dirA}|${e.dirB}`;
      if (!existingKeys.has(k)) {
        existingKeys.add(k);
        existing.connections.push(e);
        added++;
      }
    }
  }

  const out = `// 全路線の直通運転ペアおよび直通判定ルール宣言的設定ファイル (汎用直通リンカー基盤)\nmodule.exports = ${JSON.stringify(existing, null, 2)};\n`;
  fs.writeFileSync(CONFIG_PATH, out, 'utf8');
  console.log(`直通設定更新完了: 追加=${added}ペア, 未存在スキップ=${skippedMissing}組, 総ペア数=${existing.connections.length}`);
}

main();
