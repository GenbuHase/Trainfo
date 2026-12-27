// Wave 6 (前半): JR西日本 中国エリア 28路線（山陽4 + 山陰6 + 岡山/山陰/広島/山口ローカル18）
function mkStations(prefix, names, extra = {}) {
  return names.map((name, i) => ({
    id: `${prefix}-${String(i + 1).padStart(2, '0')}`,
    name,
    ...(extra[name] || {}),
  }));
}

const JR_TYPES_BASIC = {
  local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#0072bc', textColor: '#ffffff', bgColor: '#0072bc', borderColor: '#0369a1' },
  rapid: { key: 'rapid', name: '快速', nameEn: 'Rapid', shortName: '快速', color: '#ff7322', textColor: '#ffffff', bgColor: '#ff7322', borderColor: '#c2410c' },
  limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#d32f2f', textColor: '#ffffff', bgColor: '#d32f2f', borderColor: '#b71c1c' },
};

const JR_MAP = {
  '特急': 'limited_exp', 'サンライズ瀬戸': 'limited_exp', 'サンライズ出雲': 'limited_exp', 'スーパーはくと': 'limited_exp', 'スーパーいなば': 'limited_exp', 'やくも': 'limited_exp', 'スーパーまつかぜ': 'limited_exp', 'スーパーおき': 'limited_exp', 'しおかぜ': 'limited_exp', '南風': 'limited_exp', 'うずしお': 'limited_exp', 'はまかぜ': 'limited_exp',
  'マリンライナー': 'rapid', 'シティライナー': 'rapid', 'アクアライナー': 'rapid', 'ことぶき': 'rapid', 'みよしライナー': 'rapid', 'サンライナー': 'rapid', '快速': 'rapid', '通勤ライナー': 'rapid', '安芸路ライナー': 'rapid', 'とっとりライナー': 'rapid',
  '代行バス': 'substitution_bus', '普通': 'local', '各駅停車': 'local',
};

const makeTypes = (lc) => ({
  local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: lc, textColor: '#ffffff', bgColor: lc, borderColor: lc },
  rapid: { key: 'rapid', name: '快速', nameEn: 'Rapid', shortName: '快速', color: '#ff7322', textColor: '#ffffff', bgColor: '#ff7322', borderColor: '#c2410c' },
  limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#d32f2f', textColor: '#ffffff', bgColor: '#d32f2f', borderColor: '#b71c1c' },
});

const BASE = { operator: 'JR西日本', area: 'chugoku', trainTypeMap: JR_MAP, defaultCars: 4, avgSpeedKmh: 62 };

const WAVE6_JR_SPECS = [
  // === 山陽本線（4分割） ===
  {
    ...BASE, lineId: 'jr_sanyo_kamigori_okayama', name: 'JR山陽本線（上郡～岡山）', shortName: '山陽本線（上郡～岡山）', lineColor: '#88c542',
    trainTypes: makeTypes('#88c542'),
    directionNames: { inbound: '上郡・姫路方面', outbound: '岡山方面', inboundFull: '和気・上郡・姫路方面', outboundFull: '東岡山・岡山方面', inboundShort: '上り（上郡方面）', outboundShort: '下り（岡山方面）' },
    osmBbox: [34.64, 133.90, 34.90, 134.38], osmHints: ['山陽本線', 'JR'],
    yahoo: { railKeywords: ['山陽本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['上郡', '姫路', '相生', '和気', '京都', '東京', '鳥取', '三石'], outboundKeywords: ['岡山', '三原', '糸崎', '福山', '倉敷', '出雲市', '高松', '児島', '新見'] },
    stations: mkStations('JRSY1', ['上郡', '三石', '吉永', '和気', '熊山', '万富', '瀬戸', '上道', '東岡山', '高島', '西川原', '岡山'], {
      '上郡': { isMajor: true, transfers: ['JR山陽本線（姫路～上郡）', '智頭急行智頭線'] },
      '和気': { isMajor: true },
      '東岡山': { isMajor: true, transfers: ['JR赤穂線'] },
      '岡山': { lat: 34.6663, lng: 133.9182, isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（岡山～糸崎）', 'JR宇野線', 'JR津山線', 'JR吉備線（桃太郎線）', '岡山電気軌道東山本線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanyo_okayama_itozaki', name: 'JR山陽本線（岡山～糸崎）', shortName: '山陽本線（岡山～糸崎）', lineColor: '#f39800',
    trainTypes: makeTypes('#f39800'),
    directionNames: { inbound: '岡山方面', outbound: '福山・糸崎方面', inboundFull: '倉敷・岡山方面', outboundFull: '倉敷・福山・尾道・糸崎方面', inboundShort: '上り（岡山方面）', outboundShort: '下り（糸崎方面）' },
    osmBbox: [34.36, 133.00, 34.69, 133.95], osmHints: ['山陽本線', 'JR'],
    yahoo: { railKeywords: ['山陽本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['岡山', '姫路', '相生', '播州赤穂', '和気', '上郡', '東京', '福山', '倉敷'], outboundKeywords: ['糸崎', '三原', '広島', '岩国', '福山', '倉敷', '新見', '出雲市', '府中'] },
    stations: mkStations('JRSY2', ['岡山', '北長瀬', '庭瀬', '中庄', '倉敷', '西阿知', '新倉敷', '金光', '鴨方', '里庄', '笠岡', '大門', '東福山', '福山', '備後赤坂', '松永', '東尾道', '尾道', '糸崎'], {
      '岡山': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（上郡～岡山）', 'JR宇野線', 'JR津山線', 'JR吉備線（桃太郎線）'] },
      '倉敷': { isMajor: true, transfers: ['JR伯備線', '水島臨海鉄道水島本線'] },
      '新倉敷': { isMajor: true, transfers: ['JR山陽新幹線'] },
      '福山': { isMajor: true, transfers: ['JR山陽新幹線', 'JR福塩線'] },
      '尾道': { isMajor: true },
      '糸崎': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanyo_itozaki_iwakuni', name: 'JR山陽本線（糸崎～岩国）', shortName: '山陽本線（糸崎～岩国）', lineColor: '#009944',
    trainTypes: makeTypes('#009944'),
    directionNames: { inbound: '糸崎・岡山方面', outbound: '広島・岩国方面', inboundFull: '西条・三原・糸崎・岡山方面', outboundFull: '広島・宮島口・岩国方面', inboundShort: '上り（糸崎方面）', outboundShort: '下り（岩国方面）' },
    osmBbox: [34.15, 132.18, 34.48, 133.15], osmHints: ['山陽本線', 'JR'],
    yahoo: { railKeywords: ['山陽本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['糸崎', '三原', '岡山', '福山', '白市', '西条', '広島', '瀬野'], outboundKeywords: ['岩国', '徳山', '新山口', '下関', '南岩国', '大野浦', '五日市', '広島', '広', '呉', 'あき亀山', '緑井'] },
    stations: mkStations('JRSY3', [
      '糸崎', '三原', '本郷', '河内', '入野', '白市', '西高屋', '西条', '寺家', '八本松', '瀬野', '中野東', '安芸中野', '海田市', '向洋', '天神川', '広島', '新白島', '横川', '西広島', '新井口', '五日市', '廿日市', '宮内串戸', '阿品', '宮島口', '前空', '大野浦', '玖波', '大竹', '和木', '岩国',
    ], {
      '糸崎': { isMajor: true, transfers: ['JR山陽本線（岡山～糸崎）'] },
      '三原': { isMajor: true, transfers: ['JR山陽新幹線', 'JR呉線'] },
      '白市': { isMajor: true },
      '西条': { isMajor: true },
      '海田市': { isMajor: true, transfers: ['JR呉線'] },
      '広島': { lat: 34.3977, lng: 132.4754, isMajor: true, transfers: ['JR山陽新幹線', 'JR芸備線', 'JR呉線', 'JR可部線', '広島電鉄'] },
      '新白島': { transfers: ['アストラムライン'] },
      '横川': { isMajor: true, transfers: ['JR可部線', '広島電鉄'] },
      '西広島': { isMajor: true, transfers: ['広島電鉄'] },
      '宮島口': { isMajor: true, transfers: ['広島電鉄'] },
      '岩国': { isMajor: true, transfers: ['JR山陽本線（岩国～下関）', 'JR岩徳線', '錦川鉄道錦川清流線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanyo_iwakuni_shimonoseki', name: 'JR山陽本線（岩国～下関）', shortName: '山陽本線（岩国～下関）', lineColor: '#e60012',
    trainTypes: makeTypes('#e60012'),
    directionNames: { inbound: '岩国・広島方面', outbound: '徳山・新山口・下関方面', inboundFull: '柳井・岩国・広島方面', outboundFull: '徳山・新山口・厚狭・下関方面', inboundShort: '上り（岩国方面）', outboundShort: '下り（下関方面）' },
    osmBbox: [33.94, 130.90, 34.21, 132.25], osmHints: ['山陽本線', 'JR'],
    yahoo: { railKeywords: ['山陽本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['岩国', '広島', '徳山', '柳井', '光', '新山口', '宇部', '糸崎'], outboundKeywords: ['下関', '小月', '厚狭', '宇部', '新山口', '徳山', '防府', '柳井', '南岩国'] },
    stations: mkStations('JRSY4', [
      '岩国', '南岩国', '藤生', '通津', '由宇', '神代', '大畠', '柳井港', '柳井', '田布施', '岩田', '島田', '光', '下松', '櫛ケ浜', '徳山', '新南陽', '福川', '戸田', '富海', '防府', '大道', '四辻', '新山口', '嘉川', '本由良', '厚東', '宇部', '小野田', '厚狭', '埴生', '小月', '長府', '新下関', '幡生', '下関',
    ], {
      '岩国': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）', 'JR岩徳線', '錦川鉄道錦川清流線'] },
      '柳井': { isMajor: true },
      '光': { isMajor: true },
      '櫛ケ浜': { transfers: ['JR岩徳線'] },
      '徳山': { isMajor: true, transfers: ['JR山陽新幹線', 'JR岩徳線'] },
      '防府': { isMajor: true },
      '新山口': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山口線', 'JR宇部線'] },
      '宇部': { isMajor: true, transfers: ['JR宇部線'] },
      '小野田': { transfers: ['JR小野田線'] },
      '厚狭': { isMajor: true, transfers: ['JR山陽新幹線', 'JR美祢線'] },
      '新下関': { isMajor: true, transfers: ['JR山陽新幹線'] },
      '幡生': { transfers: ['JR山陰本線（益田～下関）'] },
      '下関': { lat: 33.9504, lng: 130.9221, isMajor: true, transfers: ['JR山陰本線（益田～下関）'] },
    }),
  },

  // === 山陰本線（6分割） ===
  {
    ...BASE, lineId: 'jr_sanin_kinosaki_tottori', name: 'JR山陰本線（城崎温泉～鳥取）', shortName: '山陰本線（城崎温泉～鳥取）', lineColor: '#88c542', defaultCars: 2, avgSpeedKmh: 55,
    trainTypes: makeTypes('#88c542'),
    directionNames: { inbound: '城崎温泉・豊岡方面', outbound: '浜坂・鳥取方面', inboundFull: '城崎温泉・豊岡・姫路方面', outboundFull: '香住・浜坂・鳥取・米子方面', inboundShort: '上り（城崎温泉方面）', outboundShort: '下り（鳥取方面）' },
    osmBbox: [35.48, 134.20, 35.68, 134.85], osmHints: ['山陰本線', 'JR'],
    yahoo: { railKeywords: ['山陰本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['城崎温泉', '豊岡', '浜坂', '姫路', '香住', '大阪'], outboundKeywords: ['鳥取', '米子', '浜坂', '香住', '出雲市', '倉吉'] },
    stations: mkStations('JRSN1', ['城崎温泉', '竹野', '佐津', '柴山', '香住', '鎧', '餘部', '久谷', '浜坂', '諸寄', '居組', '東浜', '岩美', '大岩', '福部', '鳥取'], {
      '城崎温泉': { isMajor: true, transfers: ['JR山陰本線（園部～城崎温泉）'] },
      '香住': { isMajor: true },
      '浜坂': { isMajor: true },
      '鳥取': { isMajor: true, transfers: ['JR山陰本線（鳥取～米子）', 'JR因美線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanin_tottori_yonago', name: 'JR山陰本線（鳥取～米子）', shortName: '山陰本線（鳥取～米子）', lineColor: '#88c542', defaultCars: 2, avgSpeedKmh: 62,
    trainTypes: makeTypes('#88c542'),
    directionNames: { inbound: '鳥取方面', outbound: '倉吉・米子方面', inboundFull: '鳥取・大阪・岡山方面', outboundFull: '倉吉・伯耆大山・米子・出雲市方面', inboundShort: '上り（鳥取方面）', outboundShort: '下り（米子方面）' },
    osmBbox: [35.40, 133.30, 35.56, 134.26], osmHints: ['山陰本線', 'JR'],
    yahoo: { railKeywords: ['山陰本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['鳥取', '浜坂', '倉吉', '岡山', '姫路', '大阪', '京都'], outboundKeywords: ['米子', '出雲市', '倉吉', '益田', '新山口', '西出雲', '松江', '大田市'] },
    stations: mkStations('JRSN2', ['鳥取', '湖山', '鳥取大学前', '末恒', '宝木', '浜村', '青谷', '泊', '松崎', '倉吉', '下北条', '由良', '浦安', '八橋', '赤碕', '中山口', '下市', '御来屋', '名和', '大山口', '淀江', '伯耆大山', '東山公園', '米子'], {
      '鳥取': { isMajor: true, transfers: ['JR山陰本線（城崎温泉～鳥取）', 'JR因美線'] },
      '倉吉': { isMajor: true },
      '伯耆大山': { isMajor: true, transfers: ['JR伯備線'] },
      '米子': { isMajor: true, transfers: ['JR山陰本線（米子～出雲市）', 'JR境線', 'JR伯備線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanin_yonago_izumoshi', name: 'JR山陰本線（米子～出雲市）', shortName: '山陰本線（米子～出雲市）', lineColor: '#f39800', defaultCars: 2, avgSpeedKmh: 62,
    trainTypes: makeTypes('#f39800'),
    directionNames: { inbound: '米子・岡山方面', outbound: '松江・出雲市方面', inboundFull: '米子・鳥取・岡山方面', outboundFull: '松江・宍道・出雲市方面', inboundShort: '上り（米子方面）', outboundShort: '下り（出雲市方面）' },
    osmBbox: [35.34, 132.73, 35.50, 133.36], osmHints: ['山陰本線', 'JR'],
    yahoo: { railKeywords: ['山陰本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['米子', '岡山', '鳥取', '松江', '東京', '新見'], outboundKeywords: ['出雲市', '西出雲', '松江', '益田', '新山口', '大田市', '浜田', '木次'] },
    stations: mkStations('JRSN3', ['米子', '安来', '荒島', '揖屋', '東松江', '松江', '乃木', '玉造温泉', '来待', '宍道', '荘原', '直江', '出雲市'], {
      '米子': { isMajor: true, transfers: ['JR山陰本線（鳥取～米子）', 'JR境線', 'JR伯備線'] },
      '安来': { isMajor: true },
      '松江': { isMajor: true },
      '宍道': { isMajor: true, transfers: ['JR木次線'] },
      '出雲市': { isMajor: true, transfers: ['JR山陰本線（出雲市～益田）', '一畑電車北松江線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanin_izumoshi_masuda', name: 'JR山陰本線（出雲市～益田）', shortName: '山陰本線（出雲市～益田）', lineColor: '#f39800', defaultCars: 2, avgSpeedKmh: 55,
    trainTypes: makeTypes('#f39800'),
    directionNames: { inbound: '出雲市・米子方面', outbound: '浜田・益田方面', inboundFull: '大田市・出雲市・米子方面', outboundFull: '江津・浜田・益田方面', inboundShort: '上り（出雲市方面）', outboundShort: '下り（益田方面）' },
    osmBbox: [34.66, 131.82, 35.39, 132.79], osmHints: ['山陰本線', 'JR'],
    yahoo: { railKeywords: ['山陰本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['出雲市', '米子', '鳥取', '岡山', '松江', '浜田', '大田市', '西出雲'], outboundKeywords: ['益田', '浜田', '新山口', '大田市', '西出雲', '江津'] },
    stations: mkStations('JRSN4', [
      '出雲市', '西出雲', '出雲神西', '江南', '小田', '田儀', '波根', '久手', '大田市', '静間', '五十猛', '仁万', '馬路', '湯里', '温泉津', '石見福光', '黒松', '浅利', '江津', '都野津', '敬川', '波子', '久代', '下府', '浜田', '西浜田', '周布', '折居', '三保三隅', '岡見', '鎌手', '石見津田', '益田',
    ], {
      '出雲市': { isMajor: true, transfers: ['JR山陰本線（米子～出雲市）', '一畑電車北松江線'] },
      '大田市': { isMajor: true },
      '江津': { isMajor: true },
      '浜田': { isMajor: true },
      '益田': { isMajor: true, transfers: ['JR山陰本線（益田～下関）', 'JR山口線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanin_masuda_shimonoseki', name: 'JR山陰本線（益田～下関）', shortName: '山陰本線（益田～下関）', lineColor: '#f39800', defaultCars: 2, avgSpeedKmh: 50,
    trainTypes: makeTypes('#f39800'),
    directionNames: { inbound: '益田方面', outbound: '長門市・下関方面', inboundFull: '東萩・益田方面', outboundFull: '長門市・小串・下関方面', inboundShort: '上り（益田方面）', outboundShort: '下り（下関方面）' },
    osmBbox: [33.94, 130.88, 34.71, 131.86], osmHints: ['山陰本線', 'JR'],
    yahoo: { railKeywords: ['山陰本線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['益田', '長門市', '東萩', '小串', '滝部', '阿川'], outboundKeywords: ['下関', '小串', '長門市', '仙崎', '滝部', '厚狭'] },
    stations: mkStations('JRSN5', [
      '益田', '戸田小浜', '飯浦', '江崎', '須佐', '宇田郷', '木与', '奈古', '長門大井', '越ケ浜', '東萩', '萩', '玉江', '三見', '飯井', '長門三隅', '長門市', '黄波戸', '長門古市', '人丸', '伊上', '長門粟野', '阿川', '特牛', '滝部', '長門二見', '宇賀本郷', '湯玉', '小串', '川棚温泉', '黒井村', '梅ケ峠', '吉見', '福江', '安岡', '梶栗郷台地', '綾羅木', '幡生', '下関',
    ], {
      '益田': { isMajor: true, transfers: ['JR山陰本線（出雲市～益田）', 'JR山口線'] },
      '東萩': { isMajor: true },
      '長門市': { isMajor: true, transfers: ['JR山陰本線（仙崎支線）', 'JR美祢線'] },
      '小串': { isMajor: true },
      '幡生': { transfers: ['JR山陽本線（岩国～下関）'] },
      '下関': { isMajor: true, transfers: ['JR山陽本線（岩国～下関）'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sanin_senzaki', name: 'JR山陰本線（仙崎支線）', shortName: '仙崎支線', lineColor: '#f39800', defaultCars: 1, avgSpeedKmh: 38,
    trainTypes: makeTypes('#f39800'),
    directionNames: { inbound: '長門市方面', outbound: '仙崎方面', inboundFull: '長門市・厚狭方面', outboundFull: '仙崎方面', inboundShort: '上り（長門市方面）', outboundShort: '下り（仙崎方面）' },
    osmBbox: [34.36, 131.16, 34.40, 131.22], osmHints: ['仙崎', '山陰本線'],
    yahoo: { railKeywords: ['山陰本線', '美祢線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['長門市', '厚狭', '下関', '小串'], outboundKeywords: ['仙崎'] },
    stations: mkStations('JRSNZ', ['長門市', '仙崎'], {
      '長門市': { isMajor: true, transfers: ['JR山陰本線（益田～下関）', 'JR美祢線'] },
      '仙崎': { isMajor: true },
    }),
  },

  // === その他 JR西日本中国18路線 ===
  {
    ...BASE, lineId: 'jr_hakubi', name: 'JR伯備線', shortName: '伯備線', lineColor: '#009944', defaultCars: 3, avgSpeedKmh: 62,
    trainTypes: makeTypes('#009944'),
    directionNames: { inbound: '倉敷・岡山方面', outbound: '新見・米子方面', inboundFull: '倉敷・岡山方面', outboundFull: '総社・備中高梁・新見・米子・出雲市方面', inboundShort: '上り（倉敷方面）', outboundShort: '下り（伯耆大山方面）' },
    osmBbox: [34.56, 133.36, 35.46, 133.65], osmHints: ['伯備線', 'JR'],
    yahoo: { railKeywords: ['伯備線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['岡山', '倉敷', '備中高梁', '新見', '総社', '播州赤穂', '糸崎'], outboundKeywords: ['米子', '出雲市', '新見', '備中高梁', '総社', '伯耆大山', '生山'] },
    stations: mkStations('JRV', [
      '倉敷', '清音', '総社', '豪渓', '日羽', '美袋', '備中広瀬', '備中高梁', '木野山', '備中川面', '方谷', '井倉', '石蟹', '新見', '布原', '備中神代', '足立', '新郷', '上石見', '生山', '上菅', '黒坂', '根雨', '武庫', '江尾', '伯耆溝口', '岸本', '伯耆大山',
    ], {
      '倉敷': { isMajor: true, transfers: ['JR山陽本線（岡山～糸崎）', '水島臨海鉄道水島本線'] },
      '清音': { transfers: ['井原鉄道井原線'] },
      '総社': { isMajor: true, transfers: ['JR吉備線（桃太郎線）', '井原鉄道井原線'] },
      '備中高梁': { isMajor: true },
      '新見': { isMajor: true, transfers: ['JR姫新線（上月～新見）', 'JR芸備線'] },
      '備中神代': { transfers: ['JR芸備線'] },
      '伯耆大山': { isMajor: true, transfers: ['JR山陰本線（鳥取～米子）'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_uno', name: 'JR宇野線', shortName: '宇野線', lineColor: '#00a0e9', defaultCars: 3, avgSpeedKmh: 62,
    trainTypes: makeTypes('#00a0e9'),
    directionNames: { inbound: '岡山方面', outbound: '茶屋町・宇野方面', inboundFull: '岡山方面', outboundFull: '茶屋町・宇野・児島・高松方面', inboundShort: '上り（岡山方面）', outboundShort: '下り（宇野方面）' },
    osmBbox: [34.48, 133.80, 34.68, 133.97], osmHints: ['宇野線', 'JR'],
    yahoo: { railKeywords: ['宇野線', '宇野みなと'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['岡山'], outboundKeywords: ['宇野', '児島', '高松', '茶屋町', '松山', '高知', '琴平'] },
    stations: mkStations('JRL', ['岡山', '大元', '備前西市', '妹尾', '備中箕島', '早島', '久々原', '茶屋町', '彦崎', '備前片岡', '迫川', '常山', '八浜', '備前田井', '宇野'], {
      '岡山': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（上郡～岡山）', 'JR山陽本線（岡山～糸崎）', 'JR津山線', 'JR吉備線（桃太郎線）'] },
      '茶屋町': { isMajor: true, transfers: ['JR本四備讃線（瀬戸大橋線）'] },
      '宇野': { isMajor: true },
    }),
  },
  {
    ...BASE, lineId: 'jr_seto_ohashi', name: 'JR本四備讃線（瀬戸大橋線）', shortName: '瀬戸大橋線', lineColor: '#0072bc', defaultCars: 5, avgSpeedKmh: 78,
    trainTypes: makeTypes('#0072bc'),
    directionNames: { inbound: '茶屋町・岡山方面', outbound: '児島・坂出・高松方面', inboundFull: '茶屋町・岡山方面', outboundFull: '児島・宇多津・坂出・高松方面', inboundShort: '上り（岡山方面）', outboundShort: '下り（高松方面）' },
    osmBbox: [34.28, 133.76, 34.60, 134.06], osmHints: ['本四備讃線', '瀬戸大橋線', '予讃線'],
    yahoo: { railKeywords: ['本四備讃', '瀬戸大橋'], companyKeywords: ['西日本旅客鉄道', '四国旅客鉄道', 'JR'], inboundKeywords: ['岡山', '茶屋町', '児島'], outboundKeywords: ['高松', '松山', '高知', '琴平', '宇多津', '観音寺', '坂出', '児島'] },
    stations: mkStations('JRM', ['茶屋町', '植松', '木見', '上の町', '児島', '宇多津', '坂出', '高松'], {
      '茶屋町': { isMajor: true, transfers: ['JR宇野線'] },
      '児島': { isMajor: true },
      '宇多津': { isMajor: true },
      '坂出': { isMajor: true },
      '高松': { lat: 34.3510, lng: 134.0468, isMajor: true },
    }),
  },
  {
    ...BASE, lineId: 'jr_tsuyama', name: 'JR津山線', shortName: '津山線', lineColor: '#f39800', defaultCars: 2, avgSpeedKmh: 50,
    trainTypes: makeTypes('#f39800'),
    directionNames: { inbound: '岡山方面', outbound: '津山方面', inboundFull: '岡山方面', outboundFull: '福渡・弓削・津山方面', inboundShort: '上り（岡山方面）', outboundShort: '下り（津山方面）' },
    osmBbox: [34.66, 133.90, 35.07, 134.03], osmHints: ['津山線', 'JR'],
    yahoo: { railKeywords: ['津山線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['岡山', '法界院', '金川', '福渡'], outboundKeywords: ['津山', '福渡', '金川', '法界院'] },
    stations: mkStations('JRT', ['岡山', '法界院', '備前原', '玉柏', '牧山', '野々口', '金川', '建部', '福渡', '神目', '弓削', '誕生寺', '小原', '亀甲', '佐良山', '津山口', '津山'], {
      '岡山': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（上郡～岡山）', 'JR山陽本線（岡山～糸崎）', 'JR宇野線', 'JR吉備線（桃太郎線）'] },
      '福渡': { isMajor: true },
      '津山': { isMajor: true, transfers: ['JR姫新線（上月～新見）', 'JR因美線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_kibi', name: 'JR吉備線（桃太郎線）', shortName: '桃太郎線', lineColor: '#e44d93', defaultCars: 2, avgSpeedKmh: 45,
    trainTypes: makeTypes('#e44d93'),
    directionNames: { inbound: '岡山方面', outbound: '総社方面', inboundFull: '備中高松・岡山方面', outboundFull: '備中高松・総社方面', inboundShort: '上り（岡山方面）', outboundShort: '下り（総社方面）' },
    osmBbox: [34.65, 133.72, 34.70, 133.94], osmHints: ['吉備線', '桃太郎線', 'JR'],
    yahoo: { railKeywords: ['桃太郎線', '吉備線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['岡山', '備中高松'], outboundKeywords: ['総社', '備中高松'] },
    stations: mkStations('JRU', ['岡山', '備前三門', '大安寺', '備前一宮', '吉備津', '備中高松', '足守', '服部', '東総社', '総社'], {
      '岡山': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（上郡～岡山）', 'JR山陽本線（岡山～糸崎）', 'JR宇野線', 'JR津山線'] },
      '備中高松': { isMajor: true },
      '総社': { isMajor: true, transfers: ['JR伯備線', '井原鉄道井原線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_kishin_west', name: 'JR姫新線（上月～新見）', shortName: '姫新線（上月～新見）', lineColor: '#e65100', defaultCars: 1, avgSpeedKmh: 45,
    trainTypes: makeTypes('#e65100'),
    directionNames: { inbound: '津山・上月方面', outbound: '中国勝山・新見方面', inboundFull: '津山・上月・佐用方面', outboundFull: '久世・中国勝山・新見方面', inboundShort: '上り（上月方面）', outboundShort: '下り（新見方面）' },
    osmBbox: [34.97, 133.44, 35.12, 134.35], osmHints: ['姫新線', 'JR'],
    yahoo: { railKeywords: ['姫新線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['上月', '佐用', '播磨新宮', '津山', '林野', '姫路'], outboundKeywords: ['新見', '中国勝山', '津山', '月田'] },
    stations: mkStations('JRKW', ['上月', '美作土居', '美作江見', '楢原', '林野', '勝間田', '西勝間田', '美作大崎', '東津山', '津山', '院庄', '美作千代', '坪井', '美作追分', '美作落合', '古見', '久世', '中国勝山', '月田', '富原', '刑部', '丹治部', '岩山', '新見'], {
      '上月': { isMajor: true, transfers: ['JR姫新線'] },
      '東津山': { transfers: ['JR因美線'] },
      '津山': { isMajor: true, transfers: ['JR津山線', 'JR因美線'] },
      '中国勝山': { isMajor: true },
      '新見': { isMajor: true, transfers: ['JR伯備線', 'JR芸備線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_inbi', name: 'JR因美線', shortName: '因美線', lineColor: '#8d5025', defaultCars: 2, avgSpeedKmh: 46,
    trainTypes: makeTypes('#8d5025'),
    directionNames: { inbound: '鳥取方面', outbound: '智頭・東津山方面', inboundFull: '郡家・鳥取方面', outboundFull: '智頭・津山・東津山方面', inboundShort: '上り（鳥取方面）', outboundShort: '下り（東津山方面）' },
    osmBbox: [35.04, 134.00, 35.51, 134.33], osmHints: ['因美線', 'JR'],
    yahoo: { railKeywords: ['因美線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['鳥取', '郡家', '用瀬', '智頭'], outboundKeywords: ['東津山', '津山', '智頭', '那岐', '岡山', '京都', '姫路', '若桜'] },
    stations: mkStations('JRB', ['鳥取', '津ノ井', '東郡家', '郡家', '河原', '国英', '鷹狩', '用瀬', '因幡社', '智頭', '土師', '那岐', '美作河井', '知和', '美作加茂', '三浦', '美作滝尾', '高野', '東津山'], {
      '鳥取': { isMajor: true, transfers: ['JR山陰本線（城崎温泉～鳥取）', 'JR山陰本線（鳥取～米子）'] },
      '郡家': { isMajor: true, transfers: ['若桜鉄道若桜線'] },
      '智頭': { isMajor: true, transfers: ['智頭急行智頭線'] },
      '東津山': { isMajor: true, transfers: ['JR姫新線（上月～新見）', 'JR津山線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_sakai', name: 'JR境線', shortName: '境線', lineColor: '#0073bc', defaultCars: 2, avgSpeedKmh: 42,
    trainTypes: makeTypes('#0073bc'),
    directionNames: { inbound: '米子方面', outbound: '境港方面', inboundFull: '米子方面', outboundFull: '米子空港・境港方面', inboundShort: '上り（米子方面）', outboundShort: '下り（境港方面）' },
    osmBbox: [35.41, 133.21, 35.56, 133.36], osmHints: ['境線', 'JR'],
    yahoo: { railKeywords: ['境線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['米子'], outboundKeywords: ['境港', '米子空港'] },
    stations: mkStations('JRC', ['米子', '博労町', '富士見町', '後藤', '三本松口', '河崎口', '弓ケ浜', '和田浜', '大篠津町', '米子空港', '中浜', '高松町', '余子', '上道', '馬場崎町', '境港'], {
      '米子': { isMajor: true, transfers: ['JR山陰本線（鳥取～米子）', 'JR山陰本線（米子～出雲市）', 'JR伯備線'] },
      '米子空港': { isMajor: true },
      '境港': { isMajor: true },
    }),
  },
  {
    ...BASE, lineId: 'jr_kisuki', name: 'JR木次線', shortName: '木次線', lineColor: '#ffd400', defaultCars: 1, avgSpeedKmh: 38,
    trainTypes: { local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#ca8a04', textColor: '#ffffff', bgColor: '#ca8a04', borderColor: '#a16207' } },
    directionNames: { inbound: '宍道方面', outbound: '出雲横田・備後落合方面', inboundFull: '木次・宍道・松江方面', outboundFull: '出雲横田・備後落合方面', inboundShort: '上り（宍道方面）', outboundShort: '下り（備後落合方面）' },
    osmBbox: [35.05, 132.85, 35.43, 133.19], osmHints: ['木次線', 'JR'],
    yahoo: { railKeywords: ['木次線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['宍道', '松江', '木次', '出雲横田'], outboundKeywords: ['備後落合', '出雲横田', '木次'] },
    stations: mkStations('JRE', ['宍道', '南宍道', '加茂中', '幡屋', '出雲大東', '南大東', '木次', '日登', '下久野', '出雲八代', '出雲三成', '亀嵩', '出雲横田', '八川', '出雲坂根', '三井野原', '油木', '備後落合'], {
      '宍道': { isMajor: true, transfers: ['JR山陰本線（米子～出雲市）'] },
      '木次': { isMajor: true },
      '出雲横田': { isMajor: true },
      '備後落合': { isMajor: true, transfers: ['JR芸備線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_geibi', name: 'JR芸備線', shortName: '芸備線', lineColor: '#9333ea', defaultCars: 2, avgSpeedKmh: 45,
    trainTypes: makeTypes('#9333ea'),
    directionNames: { inbound: '備中神代・三次方面', outbound: '広島方面', inboundFull: '三次・備後落合・新見方面', outboundFull: '三次・下深川・広島方面', inboundShort: '上り（新見方面）', outboundShort: '下り（広島方面）' },
    osmBbox: [34.38, 132.45, 35.02, 133.48], osmHints: ['芸備線', 'JR'],
    yahoo: { railKeywords: ['芸備線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['新見', '備後落合', '東城', '備後庄原', '三次', '狩留家', '志和口', '下深川'], outboundKeywords: ['広島', '下深川', '三次', '備後落合', '備後庄原'] },
    stations: mkStations('JRP', [
      '備中神代', '坂根', '市岡', '矢神', '野馳', '東城', '備後八幡', '内名', '小奴可', '道後山', '備後落合', '比婆山', '備後西城', '平子', '高', '備後庄原', '備後三日市', '七塚', '山ノ内', '下和知', '塩町', '神杉', '八次', '三次', '西三次', '志和地', '上川立', '甲立', '吉田口', '向原', '井原市', '志和口', '上三田', '中三田', '白木山', '狩留家', '上深川', '中深川', '下深川', '玖村', '安芸矢口', '戸坂', '矢賀', '広島',
    ], {
      '備中神代': { isMajor: true, transfers: ['JR伯備線'] },
      '備後落合': { isMajor: true, transfers: ['JR木次線'] },
      '備後庄原': { isMajor: true },
      '塩町': { transfers: ['JR福塩線'] },
      '三次': { isMajor: true },
      '下深川': { isMajor: true },
      '広島': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（糸崎～岩国）', 'JR呉線', 'JR可部線', '広島電鉄'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_fukuen', name: 'JR福塩線', shortName: '福塩線', lineColor: '#6f42c1', defaultCars: 2, avgSpeedKmh: 45,
    trainTypes: makeTypes('#6f42c1'),
    directionNames: { inbound: '福山方面', outbound: '府中・塩町・三次方面', inboundFull: '福山方面', outboundFull: '神辺・府中・塩町・三次方面', inboundShort: '上り（福山方面）', outboundShort: '下り（塩町方面）' },
    osmBbox: [34.47, 132.88, 34.82, 133.42], osmHints: ['福塩線', 'JR'],
    yahoo: { railKeywords: ['福塩線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['福山', '府中', '万能倉'], outboundKeywords: ['三次', '塩町', '府中', '神辺', '上下'] },
    stations: mkStations('JRZ', [
      '福山', '備後本庄', '横尾', '神辺', '湯田村', '道上', '万能倉', '駅家', '近田', '戸手', '上戸手', '新市', '高木', '鵜飼', '府中', '下川辺', '中畑', '河佐', '備後三川', '備後矢野', '上下', '甲奴', '梶田', '備後安田', '吉舎', '三良坂', '塩町',
    ], {
      '福山': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（岡山～糸崎）'] },
      '神辺': { isMajor: true, transfers: ['井原鉄道井原線'] },
      '府中': { isMajor: true },
      '上下': { isMajor: true },
      '塩町': { isMajor: true, transfers: ['JR芸備線'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_kure', name: 'JR呉線', shortName: '呉線', lineColor: '#f39800', defaultCars: 3, avgSpeedKmh: 55,
    trainTypes: makeTypes('#f39800'),
    directionNames: { inbound: '三原方面', outbound: '広・呉・海田市・広島方面', inboundFull: '竹原・三原方面', outboundFull: '広・呉・海田市・広島方面', inboundShort: '上り（三原方面）', outboundShort: '下り（海田市方面）' },
    osmBbox: [34.22, 132.51, 34.41, 133.11], osmHints: ['呉線', 'JR'],
    yahoo: { railKeywords: ['呉線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['三原', '広', '竹原', '糸崎', '須波', '安芸津'], outboundKeywords: ['広島', '呉', '坂', '海田市', 'あき亀山', '岩国', '広'] },
    stations: mkStations('JRY', [
      '三原', '須波', '安芸幸崎', '忠海', '安芸長浜', '大乗', '竹原', '吉名', '安芸津', '風早', '安浦', '安登', '安芸川尻', '仁方', '広', '新広', '安芸阿賀', '呉', '川原石', '吉浦', 'かるが浜', '天応', '呉ポートピア', '小屋浦', '水尻', '坂', '矢野', '海田市',
    ], {
      '三原': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（糸崎～岩国）'] },
      '竹原': { isMajor: true },
      '広': { isMajor: true },
      '呉': { isMajor: true },
      '海田市': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_kabe', name: 'JR可部線', shortName: '可部線', lineColor: '#00a0e9', defaultCars: 4, avgSpeedKmh: 42,
    trainTypes: makeTypes('#00a0e9'),
    directionNames: { inbound: '横川・広島方面', outbound: '可部・あき亀山方面', inboundFull: '横川・広島方面', outboundFull: '緑井・可部・あき亀山方面', inboundShort: '上り（横川方面）', outboundShort: '下り（あき亀山方面）' },
    osmBbox: [34.39, 132.42, 34.54, 132.53], osmHints: ['可部線', 'JR'],
    yahoo: { railKeywords: ['可部線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['広島', '横川', '糸崎', '岩国', '緑井'], outboundKeywords: ['あき亀山', '可部', '緑井'] },
    stations: mkStations('JRKB', ['横川', '三滝', '安芸長束', '下祇園', '古市橋', '大町', '緑井', '七軒茶屋', '梅林', '上八木', '中島', '可部', '河戸帆待川', 'あき亀山'], {
      '横川': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）', '広島電鉄'] },
      '大町': { transfers: ['アストラムライン'] },
      '緑井': { isMajor: true },
      '可部': { isMajor: true },
      'あき亀山': { isMajor: true },
    }),
  },
  {
    ...BASE, lineId: 'jr_gantoku', name: 'JR岩徳線', shortName: '岩徳線', lineColor: '#00a960', defaultCars: 1, avgSpeedKmh: 45,
    trainTypes: makeTypes('#00a960'),
    directionNames: { inbound: '岩国方面', outbound: '櫛ケ浜・徳山方面', inboundFull: '岩国方面', outboundFull: '周防高森・櫛ケ浜・徳山方面', inboundShort: '上り（岩国方面）', outboundShort: '下り（櫛ケ浜方面）' },
    osmBbox: [34.00, 131.82, 34.18, 132.25], osmHints: ['岩徳線', 'JR'],
    yahoo: { railKeywords: ['岩徳線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['岩国', '錦町'], outboundKeywords: ['徳山', '櫛ケ浜', '周防高森'] },
    stations: mkStations('JRGT', ['岩国', '西岩国', '川西', '柱野', '欽明路', '玖珂', '周防高森', '米川', '高水', '勝間', '大河内', '周防久保', '生野屋', '周防花岡', '櫛ケ浜'], {
      '岩国': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）', 'JR山陽本線（岩国～下関）'] },
      '川西': { transfers: ['錦川鉄道錦川清流線'] },
      '周防高森': { isMajor: true },
      '櫛ケ浜': { isMajor: true, transfers: ['JR山陽本線（岩国～下関）'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_yamaguchi', name: 'JR山口線', shortName: '山口線', lineColor: '#e65100', defaultCars: 2, avgSpeedKmh: 52,
    trainTypes: makeTypes('#e65100'),
    directionNames: { inbound: '新山口方面', outbound: '山口・津和野・益田方面', inboundFull: '新山口方面', outboundFull: '山口・津和野・益田方面', inboundShort: '上り（新山口方面）', outboundShort: '下り（益田方面）' },
    osmBbox: [34.08, 131.38, 34.68, 131.86], osmHints: ['山口線', 'JR'],
    yahoo: { railKeywords: ['山口線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['新山口', '山口', '宮野', '湯田温泉'], outboundKeywords: ['益田', '津和野', '山口', '宮野', '鳥取', '米子'] },
    stations: mkStations('JRYG', [
      '新山口', '周防下郷', '上郷', '仁保津', '大歳', '矢原', '湯田温泉', '山口', '上山口', '宮野', '仁保', '篠目', '長門峡', '渡川', '三谷', '名草', '地福', '鍋倉', '徳佐', '船平山', '津和野', '青野山', '日原', '青原', '東青原', '石見横田', '本俣賀', '益田',
    ], {
      '新山口': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（岩国～下関）', 'JR宇部線'] },
      '湯田温泉': { isMajor: true },
      '山口': { isMajor: true },
      '津和野': { isMajor: true },
      '益田': { isMajor: true, transfers: ['JR山陰本線（出雲市～益田）', 'JR山陰本線（益田～下関）'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_ube', name: 'JR宇部線', shortName: '宇部線', lineColor: '#a81e3f', defaultCars: 2, avgSpeedKmh: 48,
    trainTypes: makeTypes('#a81e3f'),
    directionNames: { inbound: '新山口方面', outbound: '宇部新川・宇部方面', inboundFull: '新山口方面', outboundFull: '宇部新川・居能・宇部方面', inboundShort: '上り（新山口方面）', outboundShort: '下り（宇部方面）' },
    osmBbox: [33.92, 131.18, 34.11, 131.42], osmHints: ['宇部線', 'JR'],
    yahoo: { railKeywords: ['宇部線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['新山口', '宇部新川'], outboundKeywords: ['宇部', '宇部新川', '居能', '小野田'] },
    stations: mkStations('JRUB', ['新山口', '上嘉川', '深溝', '周防佐山', '岩倉', '阿知須', '岐波', '丸尾', '床波', '常盤', '草江', '宇部岬', '東新川', '琴芝', '宇部新川', '居能', '岩鼻', '宇部'], {
      '新山口': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（岩国～下関）', 'JR山口線'] },
      '宇部新川': { isMajor: true },
      '居能': { transfers: ['JR小野田線'] },
      '宇部': { isMajor: true, transfers: ['JR山陽本線（岩国～下関）'] },
    }),
  },
  {
    ...BASE, lineId: 'jr_onoda', name: 'JR小野田線', shortName: '小野田線', lineColor: '#005bac', defaultCars: 1, avgSpeedKmh: 40,
    trainTypes: makeTypes('#005bac'),
    directionNames: { inbound: '居能・宇部新川方面', outbound: '小野田方面', inboundFull: '居能・宇部新川方面', outboundFull: '小野田港・小野田方面', inboundShort: '上り（居能方面）', outboundShort: '下り（小野田方面）' },
    osmBbox: [33.94, 131.15, 34.03, 131.25], osmHints: ['小野田線', 'JR'],
    yahoo: { railKeywords: ['小野田線'], companyKeywords: ['西日本旅客鉄道', 'JR'], inboundKeywords: ['宇部新川', '居能', '長門本山'], outboundKeywords: ['小野田', '雀田', '長門本山'] },
    stations: mkStations('JRON', ['居能', '妻崎', '長門長沢', '雀田', '小野田港', '南小野田', '南中川', '目出', '小野田', '浜河内', '長門本山'], {
      '居能': { isMajor: true, transfers: ['JR宇部線'] },
      '雀田': { isMajor: true },
      '小野田': { isMajor: true, transfers: ['JR山陽本線（岩国～下関）'] },
      '長門本山': { lat: 33.9277, lng: 131.1743, isMajor: true },
    }),
    // 本線 0..8 と 本山支線（雀田(3)<->浜河内(9)<->長門本山(10)）
    pairEdges: [
      ...Array.from({ length: 8 }, (_, i) => ({ fromIdx: i, toIdx: i + 1 })),
      { fromIdx: 3, toIdx: 9 },
      { fromIdx: 9, toIdx: 10 },
    ],
  },
  {
    ...BASE, lineId: 'jr_mine', name: 'JR美祢線', shortName: '美祢線', lineColor: '#e65100', defaultCars: 1, avgSpeedKmh: 42,
    trainTypes: {
      local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#e65100', textColor: '#ffffff', bgColor: '#e65100', borderColor: '#c2410c' },
      substitution_bus: { key: 'substitution_bus', name: '代行バス', nameEn: 'Bus', shortName: 'バス', color: '#d97706', textColor: '#ffffff', bgColor: '#d97706', borderColor: '#b45309' },
    },
    skipYahoo: true,
    staticTimetable: { startHour: 6, endHour: 21, intervalMin: 90, runSeconds: 3600, dwellSeconds: 180, defaultType: 'substitution_bus' },
    directionNames: { inbound: '厚狭方面', outbound: '長門市方面', inboundFull: '厚狭方面（代行バス）', outboundFull: '美祢・長門市方面（代行バス）', inboundShort: '上り（厚狭方面）', outboundShort: '下り（長門市方面）' },
    osmBbox: [34.04, 131.14, 34.40, 131.26], osmHints: ['美祢線', 'JR'],
    stations: mkStations('JRMN', ['厚狭', '湯ノ峠', '厚保', '四郎ケ原', '南大嶺', '美祢', '重安', '於福', '渋木', '長門湯本', '板持', '長門市'], {
      '厚狭': { isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（岩国～下関）'] },
      '美祢': { isMajor: true },
      '長門湯本': { isMajor: true },
      '長門市': { isMajor: true, transfers: ['JR山陰本線（益田～下関）', 'JR山陰本線（仙崎支線）'] },
    }),
  },
];

module.exports = { WAVE6_JR_SPECS };
