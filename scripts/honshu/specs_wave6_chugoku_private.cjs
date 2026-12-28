// Wave 6 (後半): 中国エリア私鉄・三セク・路面電車・新交通（9社20路線）
function mkStations(prefix, names, extra = {}) {
  return names.map((name, i) => ({
    id: `${prefix}-${String(i + 1).padStart(2, '0')}`,
    name,
    ...(extra[name] || {}),
  }));
}

const HIRODEN_TYPES = { local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#007f4e', textColor: '#ffffff', bgColor: '#007f4e', borderColor: '#005937' } };
const HIRODEN_BASE = {
  operator: '広島電鉄', area: 'chugoku', lineColor: '#007f4e', accentColor: '#ffcc00',
  defaultCars: 1, avgSpeedKmh: 16, maxSnapMeters: 450, trainTypes: HIRODEN_TYPES,
  trainTypeMap: { '普通': 'local', '各駅停車': 'local', '快速': 'local' },
  yahoo: { railKeywords: ['広電', '広島電鉄'], companyKeywords: ['広電', '広島電鉄'] },
};

const WAVE6_PRIVATE_SPECS = [
  // 智頭急行
  {
    lineId: 'chizu_express', name: '智頭急行智頭線', shortName: '智頭線', operator: '智頭急行', area: 'chugoku',
    lineColor: '#003f8e', accentColor: '#e60012', defaultCars: 2, avgSpeedKmh: 78,
    trainTypes: {
      local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#003f8e', textColor: '#ffffff', bgColor: '#003f8e', borderColor: '#002c63' },
      limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#d32f2f', textColor: '#ffffff', bgColor: '#d32f2f', borderColor: '#b71c1c' },
    },
    trainTypeMap: { '普通': 'local', 'スーパーはくと': 'limited_exp', 'スーパーいなば': 'limited_exp', '特急': 'limited_exp' },
    directionNames: { inbound: '上郡・京都・岡山方面', outbound: '智頭・鳥取方面', inboundFull: '上郡・姫路・京都・岡山方面', outboundFull: '佐用・大原・智頭・鳥取方面', inboundShort: '上り（上郡方面）', outboundShort: '下り（智頭方面）' },
    osmBbox: [34.86, 134.22, 35.29, 134.42], osmHints: ['智頭線', '智頭急行'],
    yahoo: { railKeywords: ['智頭'], companyKeywords: ['智頭急行'], inboundKeywords: ['上郡', '京都', '大阪', '岡山', '姫路', '大原'], outboundKeywords: ['智頭', '鳥取', '倉吉', '大原', '佐用'] },
    stations: mkStations('CHZ', ['上郡', '苔縄', '河野原円心', '久崎', '佐用', '平福', '石井', '宮本武蔵', '大原', '西粟倉', 'あわくら温泉', '山郷', '恋山形', '智頭'], {
      '上郡': { isMajor: true, transfers: ['JR山陽本線（姫路～上郡）', 'JR山陽本線（上郡～岡山）'] },
      '佐用': { isMajor: true, transfers: ['JR姫新線'] },
      '大原': { isMajor: true },
      '智頭': { isMajor: true, transfers: ['JR因美線'] },
    }),
  },
  // 若桜鉄道
  {
    lineId: 'wakasa_railway', name: '若桜鉄道若桜線', shortName: '若桜線', operator: '若桜鉄道', area: 'chugoku',
    lineColor: '#d32f2f', accentColor: '#2e7d32', defaultCars: 1, avgSpeedKmh: 38,
    directionNames: { inbound: '郡家・鳥取方面', outbound: '若桜方面', inboundFull: '郡家・鳥取方面', outboundFull: '八東・若桜方面', inboundShort: '上り（郡家方面）', outboundShort: '下り（若桜方面）' },
    osmBbox: [35.33, 134.24, 35.43, 134.42], osmHints: ['若桜鉄道', '若桜線'],
    yahoo: { railKeywords: ['若桜'], companyKeywords: ['若桜鉄道'], inboundKeywords: ['郡家', '鳥取'], outboundKeywords: ['若桜'] },
    trainTypeMap: { '普通': 'local' },
    stations: mkStations('WKS', ['郡家', '八頭高校前', '因幡船岡', '隼', '安部', '八東', '徳丸', '丹比', '若桜'], {
      '郡家': { isMajor: true, transfers: ['JR因美線'] },
      '若桜': { isMajor: true },
    }),
  },
  // 一畑電車（2線）
  {
    lineId: 'ichibata_kita_matsue', name: '一畑電車北松江線', shortName: '北松江線', operator: '一畑電車', area: 'chugoku',
    lineColor: '#e65100', accentColor: '#0073bc', defaultCars: 2, avgSpeedKmh: 45,
    trainTypes: {
      local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#e65100', textColor: '#ffffff', bgColor: '#e65100', borderColor: '#c2410c' },
      express: { key: 'express', name: '急行', nameEn: 'Express', shortName: '急行', color: '#0073bc', textColor: '#ffffff', bgColor: '#0073bc', borderColor: '#0369a1' },
      limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#d32f2f', textColor: '#ffffff', bgColor: '#d32f2f', borderColor: '#b71c1c' },
    },
    trainTypeMap: { '普通': 'local', '急行': 'express', '特急': 'limited_exp', 'スーパーライナー': 'limited_exp' },
    directionNames: { inbound: '電鉄出雲市方面', outbound: '松江しんじ湖温泉方面', inboundFull: '川跡・電鉄出雲市方面', outboundFull: '雲州平田・松江しんじ湖温泉方面', inboundShort: '上り（電鉄出雲市方面）', outboundShort: '下り（松江しんじ湖温泉方面）' },
    osmBbox: [35.35, 132.73, 35.50, 133.07], osmHints: ['北松江線', '一畑'],
    yahoo: { railKeywords: ['北松江', '一畑電車'], excludeKeywords: ['大社'], companyKeywords: ['一畑'], inboundKeywords: ['電鉄出雲市', '出雲市', '出雲大社前', '川跡'], outboundKeywords: ['松江しんじ湖温泉', '雲州平田', '出雲大社前'] },
    stations: mkStations('IBK', ['電鉄出雲市', '出雲科学館パークタウン前', '大津町', '武志', '川跡', '大寺', '美談', '旅伏', '雲州平田', '布崎', '湖遊館新駅', '園', '一畑口', '伊野灘', '津ノ森', '高ノ宮', '松江フォーゲルパーク', '秋鹿町', '長江', '朝日ヶ丘', '松江イングリッシュガーデン前', '松江しんじ湖温泉'], {
      '電鉄出雲市': { isMajor: true, transfers: ['JR山陰本線（米子～出雲市）', 'JR山陰本線（出雲市～益田）'] },
      '川跡': { isMajor: true, transfers: ['一畑電車大社線'] },
      '雲州平田': { isMajor: true },
      '松江しんじ湖温泉': { isMajor: true },
    }),
  },
  {
    lineId: 'ichibata_taisha', name: '一畑電車大社線', shortName: '大社線', operator: '一畑電車', area: 'chugoku',
    lineColor: '#e65100', accentColor: '#e65100', defaultCars: 2, avgSpeedKmh: 42,
    directionNames: { inbound: '川跡・電鉄出雲市方面', outbound: '出雲大社前方面', inboundFull: '川跡・電鉄出雲市・松江しんじ湖温泉方面', outboundFull: '出雲大社前方面', inboundShort: '上り（川跡方面）', outboundShort: '下り（出雲大社前方面）' },
    osmBbox: [35.37, 132.67, 35.42, 132.79], osmHints: ['大社線', '一畑'],
    yahoo: { railKeywords: ['大社線'], companyKeywords: ['一畑'], inboundKeywords: ['川跡', '出雲市', '松江しんじ湖温泉'], outboundKeywords: ['出雲大社前'] },
    trainTypeMap: { '普通': 'local', '急行': 'express', '特急': 'limited_exp' },
    stations: mkStations('IBT', ['川跡', '高浜', '遙堪', '浜山公園北口', '出雲大社前'], {
      '川跡': { isMajor: true, transfers: ['一畑電車北松江線'] },
      '遙堪': { lat: 35.389291, lng: 132.725853 },
      '出雲大社前': { isMajor: true },
    }),
  },
  // 岡山電気軌道（2線）
  {
    lineId: 'okaden_higashiyama', name: '岡山電気軌道東山本線', shortName: '東山本線', operator: '岡山電気軌道', area: 'chugoku',
    lineColor: '#0073bc', accentColor: '#f39800', defaultCars: 1, avgSpeedKmh: 15, maxSnapMeters: 400,
    directionNames: { inbound: '岡山駅前方面', outbound: '東山・おかでんミュージアム駅方面', inboundFull: '岡山駅前方面', outboundFull: '城下・東山・おかでんミュージアム駅方面', inboundShort: '上り（岡山駅前方面）', outboundShort: '下り（東山方面）' },
    osmBbox: [34.65, 133.91, 34.675, 133.95], osmHints: ['東山本線', '岡山電気軌道'],
    yahoo: { railKeywords: ['東山'], companyKeywords: ['岡山電気軌道', '岡電'], inboundKeywords: ['岡山駅前'], outboundKeywords: ['東山'] },
    trainTypeMap: { '普通': 'local' },
    stations: mkStations('OKH', ['岡山駅前', '西川緑道公園', '柳川', '城下', '県庁通り', '西大寺町・岡山芸術創造劇場ハレノワ前', '小橋', '中納言', '門田屋敷', '東山・おかでんミュージアム駅'], {
      '岡山駅前': { lat: 34.6663, lng: 133.9195, isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（上郡～岡山）', 'JR山陽本線（岡山～糸崎）', 'JR宇野線', 'JR津山線', 'JR吉備線（桃太郎線）'] },
      '柳川': { isMajor: true, transfers: ['岡山電気軌道清輝橋線'] },
      '西大寺町・岡山芸術創造劇場ハレノワ前': { lat: 34.658567, lng: 133.930510 },
      '東山・おかでんミュージアム駅': { lat: 34.656220, lng: 133.942676, isMajor: true },
    }),
  },
  {
    lineId: 'okaden_seikibashi', name: '岡山電気軌道清輝橋線', shortName: '清輝橋線', operator: '岡山電気軌道', area: 'chugoku',
    lineColor: '#f39800', accentColor: '#0073bc', defaultCars: 1, avgSpeedKmh: 15, maxSnapMeters: 400,
    directionNames: { inbound: '柳川・岡山駅前方面', outbound: '清輝橋方面', inboundFull: '柳川・岡山駅前方面', outboundFull: '郵便局前・清輝橋方面', inboundShort: '上り（岡山駅前方面）', outboundShort: '下り（清輝橋方面）' },
    osmBbox: [34.64, 133.915, 34.67, 133.935], osmHints: ['清輝橋線', '岡山電気軌道'],
    yahoo: { railKeywords: ['清輝橋'], companyKeywords: ['岡山電気軌道', '岡電'], inboundKeywords: ['岡山駅前', '柳川'], outboundKeywords: ['清輝橋'] },
    trainTypeMap: { '普通': 'local' },
    stations: mkStations('OKS', ['柳川', '郵便局前', '田町', '新西大寺町筋', '大雲寺前', '東中央町', '清輝橋'], {
      '柳川': { isMajor: true, transfers: ['岡山電気軌道東山本線'] },
      '清輝橋': { isMajor: true },
    }),
  },
  // 水島臨海鉄道
  {
    lineId: 'mizushima_rinkai', name: '水島臨海鉄道水島本線', shortName: '水島本線', operator: '水島臨海鉄道', area: 'chugoku',
    lineColor: '#005bac', accentColor: '#e65100', defaultCars: 2, avgSpeedKmh: 42,
    directionNames: { inbound: '倉敷市方面', outbound: '水島・三菱自工前方面', inboundFull: '倉敷市方面', outboundFull: '水島・三菱自工前方面', inboundShort: '上り（倉敷市方面）', outboundShort: '下り（三菱自工前方面）' },
    osmBbox: [34.50, 133.72, 34.61, 133.78], osmHints: ['水島本線', '水島臨海'],
    yahoo: { railKeywords: ['水島'], companyKeywords: ['水島臨海'], inboundKeywords: ['倉敷市'], outboundKeywords: ['三菱自工前', '水島', '倉敷貨物'] },
    trainTypeMap: { '普通': 'local' },
    stations: mkStations('MZR', ['倉敷市', '球場前', '西富井', '福井', '浦田', '弥生', '栄', '常盤', '水島', '三菱自工前'], {
      '倉敷市': { lat: 34.6010, lng: 133.7652, isMajor: true, transfers: ['JR山陽本線（岡山～糸崎）', 'JR伯備線'] },
      '水島': { isMajor: true },
      '三菱自工前': { isMajor: true },
    }),
  },
  // 井原鉄道
  {
    lineId: 'ibara_railway', name: '井原鉄道井原線', shortName: '井原線', operator: '井原鉄道', area: 'chugoku',
    lineColor: '#0073bc', accentColor: '#e60012', defaultCars: 1, avgSpeedKmh: 58,
    directionNames: { inbound: '総社方面', outbound: '井原・神辺方面', inboundFull: '清音・総社方面', outboundFull: '矢掛・井原・神辺方面', inboundShort: '上り（総社方面）', outboundShort: '下り（神辺方面）' },
    osmBbox: [34.53, 133.37, 34.69, 133.76], osmHints: ['井原線', '井原鉄道'],
    yahoo: { railKeywords: ['井原線'], companyKeywords: ['井原鉄道'], inboundKeywords: ['総社', '清音'], outboundKeywords: ['神辺', '福山', '井原'] },
    trainTypeMap: { '普通': 'local' },
    stations: mkStations('IBR', ['総社', '清音', '川辺宿', '吉備真備', '備中呉妹', '三谷', '矢掛', '小田', '早雲の里荏原', '井原', 'いずえ', '子守唄の里高屋', '御領', '湯野', '神辺'], {
      '総社': { isMajor: true, transfers: ['JR伯備線', 'JR吉備線（桃太郎線）'] },
      '清音': { transfers: ['JR伯備線'] },
      '矢掛': { isMajor: true },
      '井原': { isMajor: true },
      '神辺': { isMajor: true, transfers: ['JR福塩線'] },
    }),
  },
  // 広島電鉄（8系統・運行系統ベース・2025年8月駅前大橋ルート反映）
  {
    ...HIRODEN_BASE, lineId: 'hiroden_1', name: '広島電鉄1号線', shortName: '広電1号線',
    directionNames: { inbound: '広島駅方面', outbound: '紙屋町東・広島港方面', inboundFull: '紙屋町東・広島駅方面', outboundFull: '市役所前・宇品・広島港方面', inboundShort: '上り（広島駅方面）', outboundShort: '下り（広島港方面）' },
    osmBbox: [34.345, 132.450, 34.405, 132.482], osmHints: ['広電', '広島電鉄'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電１', '広電1', '1号線', '１号線'], inboundKeywords: ['広島駅'], outboundKeywords: ['広島港', '宇品'] },
    stationNameAliases: { '広島港・宇品': '広島港', '広電西広島・己斐': '広電西広島', '廿日市市役所前・平良': '廿日市市役所前', 'ＪＡ広島病院前': 'JA広島病院前' },
    stations: mkStations('HD1', ['広島駅', '稲荷町', '銀山町', '胡町', '八丁堀', '立町', '紙屋町東', '本通', '袋町', '中電前', '市役所前', '鷹野橋', '日赤病院前', '広電本社前', '御幸橋', '皆実町六丁目', '広大附属学校前', '県病院前', '宇品二丁目', '宇品三丁目', '宇品四丁目', '宇品五丁目', '海岸通', '元宇品口', '広島港'], {
      '広島駅': { lat: 34.3970, lng: 132.4754, isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（糸崎～岩国）', 'JR芸備線', 'JR呉線', 'JR可部線'] },
      '八丁堀': { isMajor: true },
      '紙屋町東': { isMajor: true, transfers: ['アストラムライン'] },
      '皆実町六丁目': { lat: 34.374455, lng: 132.464682 },
      '宇品二丁目': { lat: 34.366379, lng: 132.464555 },
      '宇品三丁目': { lat: 34.364314, lng: 132.464367 },
      '宇品四丁目': { lat: 34.360824, lng: 132.464058 },
      '宇品五丁目': { lat: 34.358299, lng: 132.463832 },
      '広島港': { isMajor: true },
    }),
  },
  {
    ...HIRODEN_BASE, lineId: 'hiroden_2', name: '広島電鉄2号線', shortName: '広電2号線',
    directionNames: { inbound: '広島駅方面', outbound: '広電西広島・広電宮島口方面', inboundFull: '十日市町・紙屋町・広島駅方面', outboundFull: '広電西広島・広電廿日市・広電宮島口方面', inboundShort: '上り（広島駅方面）', outboundShort: '下り（広電宮島口方面）' },
    osmBbox: [34.305, 132.295, 34.405, 132.482], osmHints: ['広電', '宮島線', '広島電鉄'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電２', '広電2', '2号線', '２号線', '宮島線'], inboundKeywords: ['広島駅', '西広島'], outboundKeywords: ['宮島口', '西広島', '商工センター'] },
    stationNameAliases: { '広島港・宇品': '広島港', '広電西広島・己斐': '広電西広島', '廿日市市役所前・平良': '廿日市市役所前', 'ＪＡ広島病院前': 'JA広島病院前' },
    stations: mkStations('HD2', ['広島駅', '稲荷町', '銀山町', '胡町', '八丁堀', '立町', '紙屋町東', '紙屋町西', '原爆ドーム前', '本川町', '十日市町', '土橋', '小網町', '天満町', '観音町', '西観音町', '福島町', '広電西広島', '東高須', '高須', '古江', '草津', '草津南', '商工センター入口', '井口', '修大協創中高前', '広電五日市', '佐伯区役所前', '楽々園', '山陽女学園前', '広電廿日市', '廿日市市役所前', '宮内', 'JA広島病院前', '地御前', '阿品東', '広電阿品', '宮島ボートレース場', '広電宮島口'], {
      '広島駅': { lat: 34.3970, lng: 132.4754, isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（糸崎～岩国）', 'JR芸備線', 'JR呉線', 'JR可部線'] },
      '八丁堀': { isMajor: true },
      '紙屋町西': { isMajor: true, transfers: ['アストラムライン'] },
      '広電西広島': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）'] },
      '広電五日市': { transfers: ['JR山陽本線（糸崎～岩国）'] },
      '広電宮島口': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）'] },
    }),
  },
  {
    ...HIRODEN_BASE, lineId: 'hiroden_3', name: '広島電鉄3号線', shortName: '広電3号線',
    directionNames: { inbound: '広電西広島方面', outbound: '宇品二丁目・広島港方面', inboundFull: '広電西広島方面', outboundFull: '紙屋町西・市役所前・宇品二丁目方面', inboundShort: '上り（広電西広島方面）', outboundShort: '下り（宇品二丁目方面）' },
    osmBbox: [34.345, 132.420, 34.402, 132.472], osmHints: ['広電', '広島電鉄'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電３', '広電3', '3号線', '３号線'], inboundKeywords: ['西広島'], outboundKeywords: ['広島港', '宇品二丁目', '広電本社前'] },
    stationNameAliases: { '広島港・宇品': '広島港', '広電西広島・己斐': '広電西広島', '廿日市市役所前・平良': '廿日市市役所前', 'ＪＡ広島病院前': 'JA広島病院前' },
    stations: mkStations('HD3', ['広電西広島', '福島町', '西観音町', '観音町', '天満町', '小網町', '土橋', '十日市町', '本川町', '原爆ドーム前', '紙屋町西', '本通', '袋町', '中電前', '市役所前', '鷹野橋', '日赤病院前', '広電本社前', '御幸橋', '皆実町六丁目', '広大附属学校前', '県病院前', '宇品二丁目'], {
      '広電西広島': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）'] },
      '紙屋町西': { isMajor: true, transfers: ['アストラムライン'] },
      '皆実町六丁目': { lat: 34.374455, lng: 132.464682 },
      '宇品二丁目': { lat: 34.366379, lng: 132.464555, isMajor: true },
    }),
  },
  {
    ...HIRODEN_BASE, lineId: 'hiroden_5', name: '広島電鉄5号線', shortName: '広電5号線',
    directionNames: { inbound: '広島駅方面', outbound: '比治山下・広島港方面', inboundFull: '比治山下・広島駅方面', outboundFull: '比治山下・皆実町六丁目・広島港方面', inboundShort: '上り（広島駅方面）', outboundShort: '下り（広島港方面）' },
    osmBbox: [34.345, 132.455, 34.402, 132.482], osmHints: ['広電', '皆実線', '広島電鉄'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電５', '広電5', '5号線', '５号線'], inboundKeywords: ['広島駅'], outboundKeywords: ['広島港', '宇品'] },
    stationNameAliases: { '広島港・宇品': '広島港', '広電西広島・己斐': '広電西広島', '廿日市市役所前・平良': '廿日市市役所前', 'ＪＡ広島病院前': 'JA広島病院前' },
    stations: mkStations('HD5', ['広島駅', '稲荷町', '松川町', '比治山下', '比治山橋', '南区役所前', '皆実町二丁目', '皆実町六丁目', '広大附属学校前', '県病院前', '宇品二丁目', '宇品三丁目', '宇品四丁目', '宇品五丁目', '海岸通', '元宇品口', '広島港'], {
      '広島駅': { lat: 34.3970, lng: 132.4754, isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（糸崎～岩国）'] },
      '皆実町二丁目': { lat: 34.377855, lng: 132.466128 },
      '皆実町六丁目': { lat: 34.374455, lng: 132.464682, isMajor: true },
      '宇品二丁目': { lat: 34.366379, lng: 132.464555 },
      '宇品三丁目': { lat: 34.364314, lng: 132.464367 },
      '宇品四丁目': { lat: 34.360824, lng: 132.464058 },
      '宇品五丁目': { lat: 34.358299, lng: 132.463832 },
      '広島港': { isMajor: true },
    }),
  },
  {
    ...HIRODEN_BASE, lineId: 'hiroden_6', name: '広島電鉄6号線', shortName: '広電6号線',
    directionNames: { inbound: '広島駅方面', outbound: '江波方面', inboundFull: '十日市町・紙屋町・広島駅方面', outboundFull: '土橋・江波方面', inboundShort: '上り（広島駅方面）', outboundShort: '下り（江波方面）' },
    osmBbox: [34.370, 132.435, 34.402, 132.482], osmHints: ['広電', '江波線', '広島電鉄'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電６', '広電6', '6号線', '６号線'], inboundKeywords: ['広島駅'], outboundKeywords: ['江波'] },
    stations: mkStations('HD6', ['広島駅', '稲荷町', '銀山町', '胡町', '八丁堀', '立町', '紙屋町東', '紙屋町西', '原爆ドーム前', '本川町', '十日市町', '土橋', '舟入町', '舟入本町', '舟入幸町', '舟入川口町', '舟入南', '江波'], {
      '広島駅': { lat: 34.3970, lng: 132.4754, isMajor: true, transfers: ['JR山陽新幹線', 'JR山陽本線（糸崎～岩国）'] },
      '江波': { isMajor: true },
    }),
  },
  {
    ...HIRODEN_BASE, lineId: 'hiroden_7', name: '広島電鉄7号線', shortName: '広電7号線',
    directionNames: { inbound: '横川駅方面', outbound: '広島港方面', inboundFull: '十日市町・横川駅方面', outboundFull: '紙屋町西・市役所前・広島港方面', inboundShort: '上り（横川駅方面）', outboundShort: '下り（広島港方面）' },
    osmBbox: [34.345, 132.445, 34.415, 132.470], osmHints: ['広電', '横川線', '広島電鉄'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電７', '広電7', '7号線', '７号線'], inboundKeywords: ['横川'], outboundKeywords: ['広島港', '広電本社前'] },
    stationNameAliases: { '広島港・宇品': '広島港', '広電西広島・己斐': '広電西広島', '廿日市市役所前・平良': '廿日市市役所前', 'ＪＡ広島病院前': 'JA広島病院前' },
    stations: mkStations('HD7', ['横川駅', '横川一丁目', '別院前', '寺町', '十日市町', '本川町', '原爆ドーム前', '紙屋町西', '本通', '袋町', '中電前', '市役所前', '鷹野橋', '日赤病院前', '広電本社前', '御幸橋', '皆実町六丁目', '広大附属学校前', '県病院前', '宇品二丁目', '宇品三丁目', '宇品四丁目', '宇品五丁目', '海岸通', '元宇品口', '広島港'], {
      '横川駅': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）', 'JR可部線'] },
      '横川一丁目': { lat: 34.407436, lng: 132.449984 },
      '皆実町六丁目': { lat: 34.374455, lng: 132.464682 },
      '宇品二丁目': { lat: 34.366379, lng: 132.464555 },
      '宇品三丁目': { lat: 34.364314, lng: 132.464367 },
      '宇品四丁目': { lat: 34.360824, lng: 132.464058 },
      '宇品五丁目': { lat: 34.358299, lng: 132.463832 },
      '広島港': { isMajor: true },
    }),
  },
  {
    ...HIRODEN_BASE, lineId: 'hiroden_8', name: '広島電鉄8号線', shortName: '広電8号線',
    directionNames: { inbound: '横川駅方面', outbound: '江波方面', inboundFull: '十日市町・横川駅方面', outboundFull: '土橋・江波方面', inboundShort: '上り（横川駅方面）', outboundShort: '下り（江波方面）' },
    osmBbox: [34.370, 132.435, 34.415, 132.460], osmHints: ['広電', '横川線', '江波線'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電８', '広電8', '8号線', '８号線'], inboundKeywords: ['横川'], outboundKeywords: ['江波'] },
    stations: mkStations('HD8', ['横川駅', '横川一丁目', '別院前', '寺町', '十日市町', '土橋', '舟入町', '舟入本町', '舟入幸町', '舟入川口町', '舟入南', '江波'], {
      '横川駅': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）', 'JR可部線'] },
      '横川一丁目': { lat: 34.407436, lng: 132.449984 },
      '江波': { isMajor: true },
    }),
  },
  {
    ...HIRODEN_BASE, lineId: 'hiroden_9', name: '広島電鉄9号線', shortName: '広電9号線',
    directionNames: { inbound: '白島方面', outbound: '八丁堀・江波方面', inboundFull: '八丁堀・白島方面', outboundFull: '八丁堀・江波方面', inboundShort: '上り（白島方面）', outboundShort: '下り（八丁堀方面）' },
    osmBbox: [34.370, 132.435, 34.415, 132.475], osmHints: ['広電', '白島線'],
    yahoo: { ...HIRODEN_BASE.yahoo, railKeywords: ['広電９', '広電9', '9号線', '９号線', '白島線'], inboundKeywords: ['白島'], outboundKeywords: ['八丁堀', '江波'] },
    stations: mkStations('HD9', ['白島', '家庭裁判所前', '縮景園前', '女学院前', '八丁堀'], {
      '白島': { isMajor: true },
      '八丁堀': { isMajor: true },
    }),
  },
  // アストラムライン
  {
    lineId: 'astram_line', name: 'アストラムライン', shortName: 'アストラムライン', operator: '広島高速交通', area: 'chugoku',
    lineColor: '#ffcc00', accentColor: '#1e3a8a', defaultCars: 6, avgSpeedKmh: 38,
    trainTypes: { local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#ffcc00', textColor: '#1e293b', bgColor: '#ffcc00', borderColor: '#ca8a04' } },
    directionNames: { inbound: '本通方面', outbound: '広域公園前方面', inboundFull: '新白島・本通方面', outboundFull: '大町・長楽寺・広域公園前方面', inboundShort: '上り（本通方面）', outboundShort: '下り（広域公園前方面）' },
    osmBbox: [34.38, 132.38, 34.48, 132.49], osmHints: ['アストラムライン', '広島新交通'],
    // 上下線分離(oneway=yes)による新白島渡り線への大回り・折り返しを防ぐため下り本線way群に固定
    wayFilter: (w) => new Set([1046111166, 328747606, 1046111165, 328747608, 24473702, 1153088891, 1153088889]).has(w.id),
    strictLineGraph: true,
    snapGapMeters: 60,
    yahoo: { railKeywords: ['アストラムライン', '広島新交通'], companyKeywords: ['広島高速交通', 'アストラム'], inboundKeywords: ['本通'], outboundKeywords: ['広域公園前', '長楽寺', '大原'] },
    trainTypeMap: { '普通': 'local', '急行': 'local' },
    stations: mkStations('AST', ['本通', '県庁前', '城北', '新白島', '白島', '牛田', '不動院前', '祇園新橋北', '西原', '中筋', '古市', '大町', '毘沙門台', '安東', '上安', '高取', '長楽寺', '伴', '大原', '伴中央', '大塚', '広域公園前'], {
      '本通': { isMajor: true, transfers: ['広島電鉄1号線'] },
      '県庁前': { isMajor: true, transfers: ['広島電鉄2号線'] },
      '新白島': { isMajor: true, transfers: ['JR山陽本線（糸崎～岩国）'] },
      '祇園新橋北': { lat: 34.4352, lng: 132.4709 },
      '大町': { isMajor: true, transfers: ['JR可部線'] },
      '長楽寺': { isMajor: true },
      '広域公園前': { isMajor: true },
    }),
  },
  // 錦川鉄道
  {
    lineId: 'nishikigawa', name: '錦川鉄道錦川清流線', shortName: '錦川清流線', operator: '錦川鉄道', area: 'chugoku',
    lineColor: '#00a0e9', accentColor: '#2e7d32', defaultCars: 1, avgSpeedKmh: 42,
    directionNames: { inbound: '川西・岩国方面', outbound: '錦町方面', inboundFull: '川西・岩国方面', outboundFull: '北河内・錦町方面', inboundShort: '上り（岩国方面）', outboundShort: '下り（錦町方面）' },
    osmBbox: [34.12, 131.95, 34.28, 132.22], osmHints: ['錦川清流線', '錦川鉄道'],
    yahoo: { railKeywords: ['錦川'], companyKeywords: ['錦川鉄道'], inboundKeywords: ['岩国', '川西'], outboundKeywords: ['錦町'] },
    trainTypeMap: { '普通': 'local' },
    stations: mkStations('NKG', ['川西', '清流新岩国', '守内かさ神', '南河内', '行波', '北河内', '椋野', '南桑', '根笠', '河山', '柳瀬', '錦町'], {
      '川西': { isMajor: true, transfers: ['JR岩徳線'] },
      '清流新岩国': { isMajor: true, transfers: ['JR山陽新幹線'] },
      '錦町': { isMajor: true },
    }),
  },
];

module.exports = { WAVE6_PRIVATE_SPECS };
