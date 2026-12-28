// Wave 5 (後半): 南海電気鉄道(10線) + 阪急電鉄(11線) + 阪神電気鉄道(4線) + 京阪電気鉄道(8線) = 33路線
function mkStations(prefix, names, extra = {}) {
  return names.map((name, i) => ({
    id: `${prefix}-${String(i + 1).padStart(2, '0')}`,
    name,
    ...(extra[name] || {}),
  }));
}

const NANKAI_TYPES = {
  local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#475569', textColor: '#ffffff', bgColor: '#475569', borderColor: '#334155' },
  semi_exp: { key: 'semi_exp', name: '準急', nameEn: 'Semi Express', shortName: '準急', color: '#0073bc', textColor: '#ffffff', bgColor: '#0073bc', borderColor: '#0369a1' },
  section_exp: { key: 'section_exp', name: '区間急行', nameEn: 'Section Express', shortName: '区急', color: '#16a34a', textColor: '#ffffff', bgColor: '#16a34a', borderColor: '#15803d' },
  airport_exp: { key: 'airport_exp', name: '空港急行', nameEn: 'Airport Express', shortName: '空急', color: '#e65100', textColor: '#ffffff', bgColor: '#e65100', borderColor: '#c2410c' },
  express: { key: 'express', name: '急行', nameEn: 'Express', shortName: '急行', color: '#16a34a', textColor: '#ffffff', bgColor: '#16a34a', borderColor: '#15803d' },
  rapid_exp: { key: 'rapid_exp', name: '快速急行', nameEn: 'Rapid Express', shortName: '快急', color: '#9333ea', textColor: '#ffffff', bgColor: '#9333ea', borderColor: '#7e22ce' },
  limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#c8102e', textColor: '#ffffff', bgColor: '#c8102e', borderColor: '#9b0c23' },
};
const NANKAI_MAP = { 'ラピート': 'limited_exp', 'サザン': 'limited_exp', 'こうや': 'limited_exp', 'りんかん': 'limited_exp', '泉北ライナー': 'limited_exp', '特急': 'limited_exp', '快速急行': 'rapid_exp', '空港急行': 'airport_exp', '急行': 'express', '区間急行': 'section_exp', '準急': 'semi_exp', '普通': 'local', '各駅停車': 'local' };
const NANKAI_BASE = { operator: '南海電気鉄道', area: 'kansai', trainTypes: NANKAI_TYPES, trainTypeMap: NANKAI_MAP, defaultCars: 6, avgSpeedKmh: 58 };

const HANKYU_TYPES = {
  local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#475569', textColor: '#ffffff', bgColor: '#475569', borderColor: '#334155' },
  semi_exp: { key: 'semi_exp', name: '準急', nameEn: 'Semi Express', shortName: '準急', color: '#16a34a', textColor: '#ffffff', bgColor: '#16a34a', borderColor: '#15803d' },
  commuter_exp: { key: 'commuter_exp', name: '通勤急行', nameEn: 'Commuter Express', shortName: '通急', color: '#0073bc', textColor: '#ffffff', bgColor: '#0073bc', borderColor: '#0369a1' },
  express: { key: 'express', name: '急行', nameEn: 'Express', shortName: '急行', color: '#e65100', textColor: '#ffffff', bgColor: '#e65100', borderColor: '#c2410c' },
  semi_limited_exp: { key: 'semi_limited_exp', name: '準特急', nameEn: 'Semi Limited Express', shortName: '準特', color: '#0284c7', textColor: '#ffffff', bgColor: '#0284c7', borderColor: '#0369a1' },
  limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#c8102e', textColor: '#ffffff', bgColor: '#c8102e', borderColor: '#9b0c23' },
  commuter_limited_exp: { key: 'commuter_limited_exp', name: '通勤特急', nameEn: 'Commuter Limited Express', shortName: '通特', color: '#d32f2f', textColor: '#ffffff', bgColor: '#d32f2f', borderColor: '#b71c1c' },
};
const HANKYU_MAP = { '通勤特急': 'commuter_limited_exp', '特急': 'limited_exp', '快速特急': 'limited_exp', '準特急': 'semi_limited_exp', '通勤急行': 'commuter_exp', '急行': 'express', '準急': 'semi_exp', '普通': 'local', '各駅停車': 'local' };
const HANKYU_BASE = { operator: '阪急電鉄', area: 'kansai', trainTypes: HANKYU_TYPES, trainTypeMap: HANKYU_MAP, defaultCars: 8, avgSpeedKmh: 62 };

const HANSHIN_TYPES = {
  local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#0073bc', textColor: '#ffffff', bgColor: '#0073bc', borderColor: '#0369a1' },
  section_exp: { key: 'section_exp', name: '区間急行', nameEn: 'Section Express', shortName: '区急', color: '#22c55e', textColor: '#ffffff', bgColor: '#22c55e', borderColor: '#16a34a' },
  express: { key: 'express', name: '急行', nameEn: 'Express', shortName: '急行', color: '#e65100', textColor: '#ffffff', bgColor: '#e65100', borderColor: '#c2410c' },
  rapid_exp: { key: 'rapid_exp', name: '快速急行', nameEn: 'Rapid Express', shortName: '快急', color: '#0284c7', textColor: '#ffffff', bgColor: '#0284c7', borderColor: '#0369a1' },
  section_limited_exp: { key: 'section_limited_exp', name: '区間特急', nameEn: 'Section Limited Express', shortName: '区特', color: '#ea580c', textColor: '#ffffff', bgColor: '#ea580c', borderColor: '#c2410c' },
  limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#c8102e', textColor: '#ffffff', bgColor: '#c8102e', borderColor: '#9b0c23' },
  direct_limited_exp: { key: 'direct_limited_exp', name: '直通特急', nameEn: 'Direct Limited Express', shortName: '直特', color: '#e60012', textColor: '#ffffff', bgColor: '#e60012', borderColor: '#b8000e' },
};
const HANSHIN_MAP = { '直通特急': 'direct_limited_exp', '区間特急': 'section_limited_exp', '特急': 'limited_exp', '快速急行': 'rapid_exp', '区間急行': 'section_exp', '急行': 'express', '準急': 'section_exp', '普通': 'local', '各駅停車': 'local' };
const HANSHIN_BASE = { operator: '阪神電気鉄道', area: 'kansai', trainTypes: HANSHIN_TYPES, trainTypeMap: HANSHIN_MAP, defaultCars: 6, avgSpeedKmh: 60 };

const KEIHAN_TYPES = {
  local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#475569', textColor: '#ffffff', bgColor: '#475569', borderColor: '#334155' },
  section_exp: { key: 'section_exp', name: '区間急行', nameEn: 'Sub Express', shortName: '区急', color: '#16a34a', textColor: '#ffffff', bgColor: '#16a34a', borderColor: '#15803d' },
  semi_exp: { key: 'semi_exp', name: '準急', nameEn: 'Semi Express', shortName: '準急', color: '#0073bc', textColor: '#ffffff', bgColor: '#0073bc', borderColor: '#0369a1' },
  express: { key: 'express', name: '急行', nameEn: 'Express', shortName: '急行', color: '#e65100', textColor: '#ffffff', bgColor: '#e65100', borderColor: '#c2410c' },
  commuter_rapid_exp: { key: 'commuter_rapid_exp', name: '通勤快急', nameEn: 'Commuter Rapid Express', shortName: '通快', color: '#9333ea', textColor: '#ffffff', bgColor: '#9333ea', borderColor: '#7e22ce' },
  rapid_exp: { key: 'rapid_exp', name: '快速急行', nameEn: 'Rapid Express', shortName: '快急', color: '#6f42c1', textColor: '#ffffff', bgColor: '#6f42c1', borderColor: '#553c9a' },
  midnight_exp: { key: 'midnight_exp', name: '深夜急行', nameEn: 'Midnight Express', shortName: '深急', color: '#1e3a8a', textColor: '#ffffff', bgColor: '#1e3a8a', borderColor: '#172554' },
  limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#c8102e', textColor: '#ffffff', bgColor: '#c8102e', borderColor: '#9b0c23' },
  rapid_limited_exp: { key: 'rapid_limited_exp', name: '快速特急', nameEn: 'Rapid Limited Express', shortName: '快特', color: '#9b0c23', textColor: '#ffffff', bgColor: '#9b0c23', borderColor: '#7f1d1d' },
};
const KEIHAN_MAP = { '快速特急': 'rapid_limited_exp', '洛楽': 'rapid_limited_exp', 'ライナー': 'limited_exp', '特急': 'limited_exp', '通勤快急': 'commuter_rapid_exp', '快速急行': 'rapid_exp', '深夜急行': 'midnight_exp', '急行': 'express', '通勤準急': 'semi_exp', '準急': 'semi_exp', '区間急行': 'section_exp', '普通': 'local', '各駅停車': 'local' };
const KEIHAN_BASE = { operator: '京阪電気鉄道', area: 'kansai', trainTypes: KEIHAN_TYPES, trainTypeMap: KEIHAN_MAP, defaultCars: 7, avgSpeedKmh: 62 };

const WAVE5_OTHER4_SPECS = [
  // === 南海電気鉄道（10線） ===
  {
    ...NANKAI_BASE, lineId: 'nankai_main', name: '南海本線', shortName: '南海本線', lineColor: '#003f8e',
    directionNames: { inbound: '難波方面', outbound: '関西空港・和歌山市方面', inboundFull: '堺・天下茶屋・難波方面', outboundFull: '泉佐野・関西空港・和歌山市方面', inboundShort: '上り（難波方面）', outboundShort: '下り（和歌山市方面）' },
    osmBbox: [34.22, 135.12, 34.67, 135.51], osmHints: ['南海本線', '南海電鉄'],
    stationNameAliases: { 'なんば(南海線)': '難波', 'なんば': '難波' },
    yahoo: { railKeywords: ['南海本線'], companyKeywords: ['南海'], inboundKeywords: ['なんば', '難波', '住ノ江', '羽倉崎', '泉佐野', '堺'], outboundKeywords: ['和歌山市', '和歌山港', '関西空港', '泉佐野', '羽倉崎', '樽井', '尾崎', 'みさき公園', '住ノ江'] },
    stations: mkStations('NK', [
      '難波', '新今宮', '天下茶屋', '岸里玉出', '粉浜', '住吉大社', '住ノ江', '七道', '堺', '湊', '石津川', '諏訪ノ森', '浜寺公園', '羽衣', '高石', '北助松', '松ノ浜', '泉大津', '忠岡', '春木', '和泉大宮', '岸和田', '蛸地蔵', '貝塚', '二色浜', '鶴原', '井原里', '泉佐野', '羽倉崎', '吉見ノ里', '岡田浦', '樽井', '尾崎', '鳥取ノ荘', '箱作', '淡輪', 'みさき公園', '孝子', '和歌山大学前', '紀ノ川', '和歌山市',
    ], {
      '難波': { isMajor: true, transfers: ['南海高野線', 'Osaka Metro御堂筋線', 'Osaka Metro四つ橋線', 'Osaka Metro千日前線', '近鉄難波線', '阪神なんば線', 'JR大和路線'] },
      '新今宮': { isMajor: true, transfers: ['JR大阪環状線', 'JR大和路線', '阪堺阪堺線'] },
      '天下茶屋': { isMajor: true, transfers: ['Osaka Metro堺筋線', '南海高野線'] },
      '岸里玉出': { transfers: ['南海汐見橋線'] },
      '堺': { isMajor: true },
      '羽衣': { isMajor: true, transfers: ['JR羽衣線', '南海高師浜線'] },
      '泉大津': { isMajor: true },
      '岸和田': { isMajor: true },
      '貝塚': { transfers: ['水間鉄道水間線'] },
      '泉佐野': { isMajor: true, transfers: ['南海空港線'] },
      'みさき公園': { isMajor: true, transfers: ['南海多奈川線'] },
      '紀ノ川': { transfers: ['南海加太線'] },
      '和歌山市': { isMajor: true, transfers: ['JRきのくに線', '南海和歌山港線'] },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_airport', name: '南海空港線', shortName: '空港線', lineColor: '#0073bc',
    directionNames: { inbound: '泉佐野・難波方面', outbound: '関西空港方面', inboundFull: '泉佐野・難波方面', outboundFull: '関西空港方面', inboundShort: '上り（泉佐野方面）', outboundShort: '下り（関西空港方面）' },
    osmBbox: [34.39, 135.22, 34.47, 135.35], osmHints: ['空港線', '南海'],
    wayFilter: (w) => /空港線/.test(w.tags?.name || ''),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['南海空港線', '空港線'], companyKeywords: ['南海'], inboundKeywords: ['なんば', '難波', '泉佐野'], outboundKeywords: ['関西空港'] },
    stations: mkStations('NKA', ['泉佐野', 'りんくうタウン', '関西空港'], {
      '泉佐野': { isMajor: true, transfers: ['南海本線'] },
      'りんくうタウン': { isMajor: true, transfers: ['JR関西空港線'] },
      '関西空港': { isMajor: true, transfers: ['JR関西空港線'] },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_takashinohama', name: '南海高師浜線', shortName: '高師浜線', lineColor: '#003f8e', defaultCars: 2, avgSpeedKmh: 34,
    directionNames: { inbound: '羽衣方面', outbound: '高師浜方面', inboundFull: '羽衣方面', outboundFull: '高師浜方面', inboundShort: '上り（羽衣方面）', outboundShort: '下り（高師浜方面）' },
    osmBbox: [34.52, 135.42, 34.55, 135.45], osmHints: ['高師浜線', '南海'],
    yahoo: { railKeywords: ['高師浜'], companyKeywords: ['南海'], inboundKeywords: ['羽衣'], outboundKeywords: ['高師浜'] },
    stations: mkStations('NKTK', ['羽衣', '伽羅橋', '高師浜'], {
      '羽衣': { isMajor: true, transfers: ['南海本線', 'JR羽衣線'] },
      '高師浜': { isMajor: true },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_tanagawa', name: '南海多奈川線', shortName: '多奈川線', lineColor: '#003f8e', defaultCars: 2, avgSpeedKmh: 36,
    directionNames: { inbound: 'みさき公園方面', outbound: '多奈川方面', inboundFull: 'みさき公園方面', outboundFull: '多奈川方面', inboundShort: '上り（みさき公園方面）', outboundShort: '下り（多奈川方面）' },
    osmBbox: [34.30, 135.11, 34.34, 135.16], osmHints: ['多奈川線', '南海'],
    yahoo: { railKeywords: ['多奈川'], companyKeywords: ['南海'], inboundKeywords: ['みさき公園'], outboundKeywords: ['多奈川'] },
    stations: mkStations('NKTN', ['みさき公園', '深日町', '深日港', '多奈川'], {
      'みさき公園': { isMajor: true, transfers: ['南海本線'] },
      '多奈川': { isMajor: true },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_kada', name: '南海加太線', shortName: '加太線', lineColor: '#00a0e9', defaultCars: 2, avgSpeedKmh: 38,
    directionNames: { inbound: '和歌山市方面', outbound: '加太方面', inboundFull: '紀ノ川・和歌山市方面', outboundFull: '加太方面', inboundShort: '上り（和歌山市方面）', outboundShort: '下り（加太方面）' },
    osmBbox: [34.23, 135.06, 34.29, 135.17], osmHints: ['加太線', '南海'],
    yahoo: { railKeywords: ['加太線'], companyKeywords: ['南海'], inboundKeywords: ['和歌山市', '紀ノ川'], outboundKeywords: ['加太'] },
    stations: mkStations('NKKD', ['紀ノ川', '東松江', '中松江', '八幡前', '西ノ庄', '二里ヶ浜', '磯ノ浦', '加太'], {
      '紀ノ川': { isMajor: true, transfers: ['南海本線'] },
      '加太': { isMajor: true },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_wakayamako', name: '南海和歌山港線', shortName: '和歌山港線', lineColor: '#003f8e', defaultCars: 2, avgSpeedKmh: 40,
    directionNames: { inbound: '和歌山市方面', outbound: '和歌山港方面', inboundFull: '和歌山市・難波方面', outboundFull: '和歌山港方面', inboundShort: '上り（和歌山市方面）', outboundShort: '下り（和歌山港方面）' },
    osmBbox: [34.20, 135.14, 34.24, 135.17], osmHints: ['和歌山港線', '南海'],
    yahoo: { railKeywords: ['和歌山港'], companyKeywords: ['南海'], inboundKeywords: ['和歌山市', '難波', 'なんば'], outboundKeywords: ['和歌山港'] },
    stations: mkStations('NKWP', ['和歌山市', '和歌山港'], {
      '和歌山市': { isMajor: true, transfers: ['南海本線', 'JRきのくに線'] },
      '和歌山港': { isMajor: true },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_koya', name: '南海高野線', shortName: '高野線', lineColor: '#009944',
    directionNames: { inbound: '難波方面', outbound: '橋本・極楽橋方面', inboundFull: '天下茶屋・難波方面', outboundFull: '中百舌鳥・河内長野・橋本・極楽橋方面', inboundShort: '上り（難波方面）', outboundShort: '下り（極楽橋方面）' },
    osmBbox: [34.22, 135.48, 34.67, 135.63], osmHints: ['高野線', '南海'],
    stationNameAliases: { 'なんば(南海線)': '難波', 'なんば': '難波' },
    yahoo: { railKeywords: ['南海高野線'], companyKeywords: ['南海'], inboundKeywords: ['なんば', '難波', '橋本', '河内長野', '三日市町', '堺東', '金剛'], outboundKeywords: ['極楽橋', '高野下', '橋本', '林間田園都市', '三日市町', '河内長野', '金剛', '北野田', '堺東', '和泉中央'] },
    stations: mkStations('NKK', [
      '難波', '今宮戎', '新今宮', '萩ノ茶屋', '天下茶屋', '岸里玉出', '帝塚山', '住吉東', '沢ノ町', '我孫子前', '浅香山', '堺東', '三国ヶ丘', '百舌鳥八幡', '中百舌鳥', '白鷺', '初芝', '萩原天神', '北野田', '狭山', '大阪狭山市', '金剛', '滝谷', '千代田', '河内長野', '三日市町', '美加の台', '千早口', '天見', '紀見峠', '林間田園都市', '御幸辻', '橋本', '紀伊清水', '学文路', '九度山', '高野下', '下古沢', '上古沢', '紀伊細川', '紀伊神谷', '極楽橋',
    ], {
      '難波': { isMajor: true, transfers: ['南海本線', 'Osaka Metro御堂筋線', 'Osaka Metro四つ橋線', 'Osaka Metro千日前線', '近鉄難波線', '阪神なんば線', 'JR大和路線'] },
      '堺東': { isMajor: true },
      '三国ヶ丘': { transfers: ['JR阪和線'] },
      '中百舌鳥': { isMajor: true, transfers: ['Osaka Metro御堂筋線', '南海泉北線'] },
      '北野田': { isMajor: true },
      '金剛': { isMajor: true },
      '河内長野': { isMajor: true, transfers: ['近鉄長野線'] },
      '林間田園都市': { isMajor: true },
      '橋本': { isMajor: true, transfers: ['JR和歌山線'] },
      '極楽橋': { isMajor: true, transfers: ['南海高野山ケーブル'] },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_shiomibashi', name: '南海汐見橋線', shortName: '汐見橋線', lineColor: '#009944', defaultCars: 2, avgSpeedKmh: 30,
    directionNames: { inbound: '汐見橋方面', outbound: '岸里玉出方面', inboundFull: '汐見橋方面', outboundFull: '岸里玉出方面', inboundShort: '上り（汐見橋方面）', outboundShort: '下り（岸里玉出方面）' },
    osmBbox: [34.62, 135.48, 34.67, 135.50], osmHints: ['汐見橋線', '高野線', '南海'],
    yahoo: { railKeywords: ['汐見橋', '高野線'], companyKeywords: ['南海'], inboundKeywords: ['汐見橋'], outboundKeywords: ['岸里玉出'] },
    stations: mkStations('NKSH', ['汐見橋', '芦原町', '木津川', '津守', '西天下茶屋', '岸里玉出'], {
      '汐見橋': { isMajor: true, transfers: ['阪神なんば線', 'Osaka Metro千日前線'] },
      '岸里玉出': { isMajor: true, transfers: ['南海本線', '南海高野線'] },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_semboku', name: '南海泉北線', shortName: '泉北線', lineColor: '#0073bc', defaultCars: 6, avgSpeedKmh: 58,
    directionNames: { inbound: '中百舌鳥・難波方面', outbound: '和泉中央方面', inboundFull: '中百舌鳥・天下茶屋・難波方面', outboundFull: '光明池・和泉中央方面', inboundShort: '上り（中百舌鳥方面）', outboundShort: '下り（和泉中央方面）' },
    osmBbox: [34.44, 135.44, 34.56, 135.52], osmHints: ['泉北高速', '泉北線', '南海'],
    wayFilter: (w) => /泉北/.test((w.tags?.name || '') + (w.tags?.operator || '')),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['泉北'], companyKeywords: ['南海', '泉北'], inboundKeywords: ['中百舌鳥', 'なんば', '難波'], outboundKeywords: ['和泉中央', '光明池'] },
    stations: mkStations('NKSB', ['中百舌鳥', '深井', '泉ケ丘', '栂・美木多', '光明池', '和泉中央'], {
      '中百舌鳥': { isMajor: true, transfers: ['南海高野線', 'Osaka Metro御堂筋線'] },
      '泉ケ丘': { isMajor: true },
      '光明池': { isMajor: true },
      '和泉中央': { isMajor: true },
    }),
  },
  {
    ...NANKAI_BASE, lineId: 'nankai_cable', name: '南海高野山ケーブル', shortName: '高野山ケーブル', lineColor: '#009944', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 5, endHour: 22, intervalMin: 20, runSeconds: 300, dwellSeconds: 120 },
    directionNames: { inbound: '極楽橋方面', outbound: '高野山方面', inboundFull: '極楽橋方面', outboundFull: '高野山方面', inboundShort: '上り（極楽橋方面）', outboundShort: '下り（高野山方面）' },
    osmBbox: [34.20, 135.55, 34.24, 135.59], osmHints: ['高野山ケーブル', '鋼索線', '南海'],
    wayFilter: (w) => w.tags?.railway === 'funicular' && /南海/.test((w.tags?.operator || '') + (w.tags?.name || '')),
    strictLineGraph: true,
    snapGapMeters: 40,
    stations: mkStations('NKC', ['極楽橋', '高野山'], {
      '極楽橋': { lat: 34.2288, lng: 135.5714, isMajor: true, transfers: ['南海高野線'] },
      '高野山': { lat: 34.2216, lng: 135.5670, isMajor: true },
    }),
  },

  // === 阪急電鉄（11線） ===
  {
    ...HANKYU_BASE, lineId: 'hankyu_kobe', name: '阪急神戸本線', shortName: '神戸本線', lineColor: '#0073bc',
    directionNames: { inbound: '大阪梅田方面', outbound: '神戸三宮・新開地方面', inboundFull: '西宮北口・十三・大阪梅田方面', outboundFull: '西宮北口・神戸三宮・新開地方面', inboundShort: '上り（大阪梅田方面）', outboundShort: '下り（神戸三宮方面）' },
    osmBbox: [34.68, 135.18, 34.76, 135.51], osmHints: ['阪急神戸本線', '神戸本線', '阪急'],
    wayFilter: (w) => /阪急.*神戸線/.test(w.tags?.name || '') && !/神戸高速/.test(w.tags?.name || ''),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['阪急神戸本線', '神戸本線'], companyKeywords: ['阪急'], inboundKeywords: ['梅田', '西宮北口'], outboundKeywords: ['三宮', '新開地', '高速神戸', '西宮北口', '姫路', '須磨浦公園'] },
    stations: mkStations('HK', ['大阪梅田', '中津', '十三', '神崎川', '園田', '塚口', '武庫之荘', '西宮北口', '夙川', '芦屋川', '岡本', '御影', '六甲', '王子公園', '春日野道', '神戸三宮'], {
      '大阪梅田': { isMajor: true, transfers: ['阪急宝塚本線', '阪急京都本線', 'JR大阪環状線', 'JR京都線', 'JR神戸線', 'Osaka Metro御堂筋線', 'Osaka Metro谷町線', 'Osaka Metro四つ橋線', '阪神本線'] },
      '十三': { isMajor: true, transfers: ['阪急宝塚本線', '阪急京都本線'] },
      '塚口': { transfers: ['阪急伊丹線'] },
      '西宮北口': { isMajor: true, transfers: ['阪急今津線（北線）', '阪急今津線（南線）'] },
      '夙川': { transfers: ['阪急甲陽線'] },
      '神戸三宮': { isMajor: true, transfers: ['阪急神戸高速線', 'JR神戸線', '阪神本線', '神戸市営地下鉄西神・山手線', '神戸市営地下鉄海岸線', 'ポートライナー'] },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_kobe_kosoku', name: '阪急神戸高速線', shortName: '阪急神戸高速線', lineColor: '#0073bc',
    directionNames: { inbound: '神戸三宮・大阪梅田方面', outbound: '高速神戸・新開地方面', inboundFull: '神戸三宮・西宮北口・大阪梅田方面', outboundFull: '高速神戸・新開地方面', inboundShort: '上り（神戸三宮方面）', outboundShort: '下り（新開地方面）' },
    osmBbox: [34.67, 135.16, 34.70, 135.20], osmHints: ['神戸高速線', '阪急'],
    yahoo: { railKeywords: ['神戸高速線'], excludeKeywords: ['阪神', '神戸電鉄'], companyKeywords: ['阪急', '神戸高速'], inboundKeywords: ['梅田', '三宮', '西宮北口'], outboundKeywords: ['新開地', '高速神戸', '須磨浦公園', '姫路'] },
    stations: mkStations('HKKK', ['神戸三宮', '花隈', '高速神戸', '新開地'], {
      '神戸三宮': { isMajor: true, transfers: ['阪急神戸本線', 'JR神戸線', '阪神本線', '神戸市営地下鉄西神・山手線'] },
      '高速神戸': { transfers: ['阪神神戸高速線'] },
      '新開地': { isMajor: true, transfers: ['阪神神戸高速線', '神戸電鉄神戸高速線'] },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_itami', name: '阪急伊丹線', shortName: '伊丹線', lineColor: '#0073bc', defaultCars: 4, avgSpeedKmh: 42,
    directionNames: { inbound: '塚口方面', outbound: '伊丹方面', inboundFull: '塚口・大阪梅田方面', outboundFull: '伊丹方面', inboundShort: '上り（塚口方面）', outboundShort: '下り（伊丹方面）' },
    osmBbox: [34.74, 135.40, 34.79, 135.43], osmHints: ['伊丹線', '阪急'],
    yahoo: { railKeywords: ['伊丹線'], companyKeywords: ['阪急'], inboundKeywords: ['塚口', '梅田'], outboundKeywords: ['伊丹'] },
    stations: mkStations('HKIT', ['塚口', '稲野', '新伊丹', '伊丹'], {
      '塚口': { isMajor: true, transfers: ['阪急神戸本線'] },
      '伊丹': { isMajor: true },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_imazu_north', name: '阪急今津線（北線）', shortName: '今津北線', lineColor: '#0073bc', defaultCars: 6, avgSpeedKmh: 48,
    directionNames: { inbound: '宝塚方面', outbound: '西宮北口方面', inboundFull: '逆瀬川・宝塚方面', outboundFull: '西宮北口方面', inboundShort: '上り（宝塚方面）', outboundShort: '下り（西宮北口方面）' },
    osmBbox: [34.74, 135.33, 34.82, 135.37], osmHints: ['今津線', '阪急'],
    yahoo: { railKeywords: ['今津線'], companyKeywords: ['阪急'], inboundKeywords: ['宝塚'], outboundKeywords: ['西宮北口', '梅田'] },
    stations: mkStations('HKIN', ['宝塚', '宝塚南口', '逆瀬川', '小林', '仁川', '甲東園', '門戸厄神', '西宮北口'], {
      '宝塚': { isMajor: true, transfers: ['阪急宝塚本線', 'JR宝塚線'] },
      '西宮北口': { isMajor: true, transfers: ['阪急神戸本線', '阪急今津線（南線）'] },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_imazu_south', name: '阪急今津線（南線）', shortName: '今津南線', lineColor: '#0073bc', defaultCars: 3, avgSpeedKmh: 38,
    directionNames: { inbound: '西宮北口方面', outbound: '今津方面', inboundFull: '西宮北口方面', outboundFull: '今津方面', inboundShort: '上り（西宮北口方面）', outboundShort: '下り（今津方面）' },
    osmBbox: [34.72, 135.34, 34.76, 135.37], osmHints: ['今津線', '阪急'],
    wayFilter: (w) => /今津線/.test(w.tags?.name || '') || (!w.tags?.name && /阪急/.test(w.tags?.operator || '')),
    strictLineGraph: true,
    snapGapMeters: 120,
    yahoo: { railKeywords: ['今津線'], companyKeywords: ['阪急'], inboundKeywords: ['西宮北口'], outboundKeywords: ['今津'] },
    stations: mkStations('HKIS', ['西宮北口', '阪神国道', '今津'], {
      '西宮北口': { isMajor: true, transfers: ['阪急神戸本線', '阪急今津線（北線）'] },
      '今津': { isMajor: true, transfers: ['阪神本線'] },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_koyo', name: '阪急甲陽線', shortName: '甲陽線', lineColor: '#0073bc', defaultCars: 3, avgSpeedKmh: 38,
    directionNames: { inbound: '夙川方面', outbound: '甲陽園方面', inboundFull: '夙川方面', outboundFull: '甲陽園方面', inboundShort: '上り（夙川方面）', outboundShort: '下り（甲陽園方面）' },
    osmBbox: [34.73, 135.32, 34.77, 135.34], osmHints: ['甲陽線', '阪急'],
    yahoo: { railKeywords: ['甲陽線'], companyKeywords: ['阪急'], inboundKeywords: ['夙川'], outboundKeywords: ['甲陽園'] },
    stations: mkStations('HKKY', ['夙川', '苦楽園口', '甲陽園'], {
      '夙川': { isMajor: true, transfers: ['阪急神戸本線'] },
      '甲陽園': { isMajor: true },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_takarazuka', name: '阪急宝塚本線', shortName: '宝塚本線', lineColor: '#e65100',
    directionNames: { inbound: '大阪梅田方面', outbound: '川西能勢口・宝塚方面', inboundFull: '十三・大阪梅田方面', outboundFull: '石橋阪大前・川西能勢口・宝塚方面', inboundShort: '上り（大阪梅田方面）', outboundShort: '下り（宝塚方面）' },
    osmBbox: [34.69, 135.33, 34.84, 135.51], osmHints: ['阪急宝塚本線', '宝塚本線', '阪急'],
    wayFilter: (w) => /宝塚(本)?線/.test(w.tags?.name || ''),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['阪急宝塚本線', '宝塚本線'], companyKeywords: ['阪急'], inboundKeywords: ['梅田', '豊中', '池田', '雲雀丘花屋敷'], outboundKeywords: ['宝塚', '雲雀丘花屋敷', '川西能勢口', '日生中央', '池田', '豊中'] },
    stations: mkStations('HKT', ['大阪梅田', '中津', '十三', '三国', '庄内', '服部天神', '曽根', '岡町', '豊中', '蛍池', '石橋阪大前', '池田', '川西能勢口', '雲雀丘花屋敷', '山本', '中山観音', '売布神社', '清荒神', '宝塚'], {
      '大阪梅田': { isMajor: true, transfers: ['阪急神戸本線', '阪急京都本線', 'JR大阪環状線', 'JR京都線', 'JR神戸線', 'Osaka Metro御堂筋線', '阪神本線'] },
      '十三': { isMajor: true, transfers: ['阪急神戸本線', '阪急京都本線'] },
      '蛍池': { transfers: ['大阪モノレール本線'] },
      '石橋阪大前': { isMajor: true, transfers: ['阪急箕面線'] },
      '川西能勢口': { isMajor: true, transfers: ['能勢電鉄妙見線', 'JR宝塚線'] },
      '雲雀丘花屋敷': { isMajor: true },
      '宝塚': { isMajor: true, transfers: ['阪急今津線（北線）', 'JR宝塚線'] },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_minoo', name: '阪急箕面線', shortName: '箕面線', lineColor: '#e65100', defaultCars: 4, avgSpeedKmh: 40,
    directionNames: { inbound: '石橋阪大前方面', outbound: '箕面方面', inboundFull: '石橋阪大前・大阪梅田方面', outboundFull: '箕面方面', inboundShort: '上り（石橋阪大前方面）', outboundShort: '下り（箕面方面）' },
    osmBbox: [34.80, 135.43, 34.84, 135.48], osmHints: ['箕面線', '阪急'],
    yahoo: { railKeywords: ['箕面線'], companyKeywords: ['阪急'], inboundKeywords: ['石橋阪大前', '梅田'], outboundKeywords: ['箕面'] },
    stations: mkStations('HKMN', ['石橋阪大前', '桜井', '牧落', '箕面'], {
      '石橋阪大前': { isMajor: true, transfers: ['阪急宝塚本線'] },
      '箕面': { isMajor: true },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_kyoto', name: '阪急京都本線', shortName: '京都本線', lineColor: '#009944',
    directionNames: { inbound: '大阪梅田方面', outbound: '高槻市・桂・京都河原町方面', inboundFull: '十三・大阪梅田・天下茶屋方面', outboundFull: '淡路・高槻市・桂・京都河原町方面', inboundShort: '上り（大阪梅田方面）', outboundShort: '下り（京都河原町方面）' },
    osmBbox: [34.69, 135.47, 35.02, 135.78], osmHints: ['阪急京都本線', '京都本線', '阪急'],
    yahoo: { railKeywords: ['阪急京都本線', '京都本線'], companyKeywords: ['阪急'], inboundKeywords: ['梅田', '天下茶屋', '淡路', '正雀', '相川', '高槻市', '茨木市'], outboundKeywords: ['京都河原町', '河原町', '桂', '高槻市', '茨木市', '北千里', '正雀', '嵐山'] },
    stations: mkStations('HKK', [
      '大阪梅田', '十三', '南方', '崇禅寺', '淡路', '上新庄', '相川', '正雀', '摂津市', '南茨木', '茨木市', '総持寺', '富田', '高槻市', '上牧', '水無瀬', '大山崎', '西山天王山', '長岡天神', '西向日', '東向日', '洛西口', '桂', '西京極', '西院', '大宮', '烏丸', '京都河原町',
    ], {
      '大阪梅田': { isMajor: true, transfers: ['阪急神戸本線', '阪急宝塚本線', 'JR大阪環状線', 'JR京都線', 'JR神戸線', 'Osaka Metro御堂筋線', '阪神本線'] },
      '十三': { isMajor: true, transfers: ['阪急神戸本線', '阪急宝塚本線'] },
      '淡路': { isMajor: true, transfers: ['阪急千里線', 'JRおおさか東線'] },
      '南茨木': { transfers: ['大阪モノレール本線'] },
      '茨木市': { isMajor: true },
      '高槻市': { isMajor: true },
      '長岡天神': { isMajor: true },
      '桂': { isMajor: true, transfers: ['阪急嵐山線'] },
      '烏丸': { isMajor: true, transfers: ['京都市営地下鉄烏丸線'] },
      '京都河原町': { isMajor: true },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_senri', name: '阪急千里線', shortName: '千里線', lineColor: '#009944', defaultCars: 8,
    directionNames: { inbound: '天神橋筋六丁目・天下茶屋方面', outbound: '淡路・北千里方面', inboundFull: '天神橋筋六丁目・日本橋・天下茶屋方面', outboundFull: '淡路・山田・北千里方面', inboundShort: '上り（天神橋筋六丁目方面）', outboundShort: '下り（北千里方面）' },
    osmBbox: [34.70, 135.49, 34.83, 135.54], osmHints: ['千里線', '阪急'],
    yahoo: { railKeywords: ['千里線'], companyKeywords: ['阪急'], inboundKeywords: ['天神橋筋六丁目', '天下茶屋', '梅田', '淡路'], outboundKeywords: ['北千里', '高槻市', '茨木市', '相川', '正雀'] },
    stations: mkStations('HKS', ['天神橋筋六丁目', '柴島', '淡路', '下新庄', '吹田', '豊津', '関大前', '千里山', '南千里', '山田', '北千里'], {
      '天神橋筋六丁目': { isMajor: true, transfers: ['Osaka Metro堺筋線', 'Osaka Metro谷町線'] },
      '淡路': { isMajor: true, transfers: ['阪急京都本線', 'JRおおさか東線'] },
      '山田': { transfers: ['大阪モノレール本線'] },
      '北千里': { isMajor: true },
    }),
  },
  {
    ...HANKYU_BASE, lineId: 'hankyu_arashiyama', name: '阪急嵐山線', shortName: '嵐山線', lineColor: '#009944', defaultCars: 4, avgSpeedKmh: 45,
    directionNames: { inbound: '桂方面', outbound: '嵐山方面', inboundFull: '桂・京都河原町・大阪梅田方面', outboundFull: '嵐山方面', inboundShort: '上り（桂方面）', outboundShort: '下り（嵐山方面）' },
    osmBbox: [34.97, 135.67, 35.02, 135.72], osmHints: ['阪急嵐山線', '嵐山線'],
    yahoo: { railKeywords: ['阪急嵐山線', '嵐山線'], excludeKeywords: ['嵐電', '京福'], companyKeywords: ['阪急'], inboundKeywords: ['桂', '河原町', '梅田'], outboundKeywords: ['嵐山'] },
    stations: mkStations('HKAR', ['桂', '上桂', '松尾大社', '嵐山'], {
      '桂': { isMajor: true, transfers: ['阪急京都本線'] },
      '嵐山': { isMajor: true },
    }),
  },

  // === 阪神電気鉄道（4線） ===
  {
    ...HANSHIN_BASE, lineId: 'hanshin_main', name: '阪神本線', shortName: '阪神本線', lineColor: '#0073bc',
    directionNames: { inbound: '大阪梅田方面', outbound: '神戸三宮・元町方面', inboundFull: '尼崎・大阪梅田方面', outboundFull: '甲子園・神戸三宮・元町・山陽姫路方面', inboundShort: '上り（大阪梅田方面）', outboundShort: '下り（元町方面）' },
    osmBbox: [34.68, 135.18, 34.74, 135.51], osmHints: ['阪神本線', '阪神電気鉄道'],
    yahoo: { railKeywords: ['阪神本線'], companyKeywords: ['阪神'], inboundKeywords: ['梅田', '尼崎', '奈良', '石屋川', '御影'], outboundKeywords: ['元町', '三宮', '高速神戸', '新開地', '姫路', '東須磨', '須磨浦公園', '御影', '石屋川', '尼崎'] },
    stations: mkStations('HS', [
      '大阪梅田', '福島', '野田', '淀川', '姫島', '千船', '杭瀬', '大物', '尼崎', '出屋敷', '尼崎センタープール前', '武庫川', '鳴尾・武庫川女子大前', '甲子園', '久寿川', '今津', '西宮', '打出', '芦屋', '深江', '青木', '魚崎', '住吉', '御影', '石屋川', '新在家', '大石', '西灘', '岩屋', '春日野道', '神戸三宮', '元町',
    ], {
      '大阪梅田': { isMajor: true, transfers: ['JR大阪環状線', 'JR京都線', 'JR神戸線', 'Osaka Metro御堂筋線', 'Osaka Metro谷町線', 'Osaka Metro四つ橋線', '阪急神戸本線', '阪急宝塚本線', '阪急京都本線'] },
      '野田': { transfers: ['Osaka Metro千日前線', 'JR東西線'] },
      '尼崎': { isMajor: true, transfers: ['阪神なんば線'] },
      '武庫川': { transfers: ['阪神武庫川線'] },
      '甲子園': { isMajor: true },
      '今津': { transfers: ['阪急今津線（南線）'] },
      '西宮': { isMajor: true },
      '芦屋': { isMajor: true },
      '魚崎': { transfers: ['六甲ライナー'] },
      '御影': { isMajor: true },
      '神戸三宮': { isMajor: true, transfers: ['JR神戸線', '阪急神戸本線', '神戸市営地下鉄西神・山手線', '神戸市営地下鉄海岸線', 'ポートライナー'] },
      '元町': { isMajor: true, transfers: ['阪神神戸高速線', 'JR神戸線'] },
    }),
  },
  {
    ...HANSHIN_BASE, lineId: 'hanshin_namba', name: '阪神なんば線', shortName: '阪神なんば線', lineColor: '#0073bc',
    directionNames: { inbound: '尼崎・神戸三宮方面', outbound: '大阪難波・近鉄奈良方面', inboundFull: '西九条・尼崎・神戸三宮方面', outboundFull: '大阪難波・生駒・近鉄奈良方面', inboundShort: '上り（尼崎方面）', outboundShort: '下り（大阪難波方面）' },
    osmBbox: [34.65, 135.40, 34.73, 135.51], osmHints: ['阪神なんば線', '阪神'],
    yahoo: { railKeywords: ['阪神なんば線'], companyKeywords: ['阪神'], inboundKeywords: ['尼崎', '三宮', '姫路', '高速神戸', '西九条', '東須磨'], outboundKeywords: ['大阪難波', '難波', '近鉄奈良', '奈良', '大和西大寺', '東花園', '東生駒', '生駒', '西九条'] },
    stations: mkStations('HSN', ['尼崎', '大物', '出来島', '福', '伝法', '千鳥橋', '西九条', '九条', 'ドーム前', '桜川', '大阪難波'], {
      '尼崎': { isMajor: true, transfers: ['阪神本線'] },
      '西九条': { isMajor: true, transfers: ['JR大阪環状線', 'JRゆめ咲線'] },
      '九条': { transfers: ['Osaka Metro中央線'] },
      'ドーム前': { transfers: ['Osaka Metro長堀鶴見緑地線'] },
      '桜川': { transfers: ['Osaka Metro千日前線'] },
      '大阪難波': { isMajor: true, transfers: ['近鉄難波線', 'Osaka Metro御堂筋線', 'Osaka Metro四つ橋線', 'Osaka Metro千日前線', '南海本線', '南海高野線', 'JR大和路線'] },
    }),
  },
  {
    ...HANSHIN_BASE, lineId: 'hanshin_mukogawa', name: '阪神武庫川線', shortName: '武庫川線', lineColor: '#0073bc', defaultCars: 2, avgSpeedKmh: 36,
    directionNames: { inbound: '武庫川方面', outbound: '武庫川団地前方面', inboundFull: '武庫川方面', outboundFull: '武庫川団地前方面', inboundShort: '上り（武庫川方面）', outboundShort: '下り（武庫川団地前方面）' },
    osmBbox: [34.70, 135.36, 34.73, 135.40], osmHints: ['武庫川線', '阪神'],
    wayFilter: (w) => /武庫川線/.test(w.tags?.name || ''),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['武庫川線'], companyKeywords: ['阪神'], inboundKeywords: ['武庫川'], outboundKeywords: ['武庫川団地前'] },
    stations: mkStations('HSM', ['武庫川', '東鳴尾', '洲先', '武庫川団地前'], {
      '武庫川': { isMajor: true, transfers: ['阪神本線'] },
      '武庫川団地前': { isMajor: true },
    }),
  },
  {
    ...HANSHIN_BASE, lineId: 'hanshin_kobe_kosoku', name: '阪神神戸高速線', shortName: '阪神神戸高速線', lineColor: '#0073bc',
    directionNames: { inbound: '元町・神戸三宮・大阪梅田方面', outbound: '高速神戸・西代・山陽姫路方面', inboundFull: '元町・神戸三宮・大阪梅田方面', outboundFull: '高速神戸・新開地・西代・山陽姫路方面', inboundShort: '上り（元町方面）', outboundShort: '下り（西代方面）' },
    osmBbox: [34.65, 135.14, 34.70, 135.20], osmHints: ['神戸高速線', '阪神'],
    yahoo: { railKeywords: ['神戸高速線'], excludeKeywords: ['阪急', '神戸電鉄'], companyKeywords: ['阪神', '神戸高速'], inboundKeywords: ['梅田', '元町', '三宮', '尼崎', '西宮'], outboundKeywords: ['姫路', '西代', '東須磨', '須磨浦公園', '新開地', '高速神戸', '飾磨'] },
    stations: mkStations('HSK', ['元町', '西元町', '高速神戸', '新開地', '大開', '高速長田', '西代'], {
      '元町': { isMajor: true, transfers: ['阪神本線', 'JR神戸線'] },
      '高速神戸': { transfers: ['阪急神戸高速線'] },
      '新開地': { isMajor: true, transfers: ['阪急神戸高速線', '神戸電鉄神戸高速線'] },
      '西代': { isMajor: true, transfers: ['山陽電鉄本線'] },
    }),
  },

  // === 京阪電気鉄道（8線） ===
  {
    ...KEIHAN_BASE, lineId: 'keihan_main', name: '京阪本線', shortName: '京阪本線', lineColor: '#005bac',
    directionNames: { inbound: '淀屋橋方面', outbound: '枚方市・三条・出町柳方面', inboundFull: '京橋・天満橋・淀屋橋・中之島方面', outboundFull: '枚方市・中書島・三条・出町柳方面', inboundShort: '上り（淀屋橋方面）', outboundShort: '下り（三条方面）' },
    osmBbox: [34.68, 135.49, 35.02, 135.79], osmHints: ['京阪本線', '京阪'],
    yahoo: { railKeywords: ['京阪本線'], companyKeywords: ['京阪'], inboundKeywords: ['淀屋橋', '中之島', '萱島', '天満橋', '枚方市', '寝屋川市', '守口市', '樟葉'], outboundKeywords: ['出町柳', '三条', '樟葉', '枚方市', '淀', '萱島', '中書島', '宇治', '私市'] },
    stations: mkStations('KH', [
      '淀屋橋', '北浜', '天満橋', '京橋', '野江', '関目', '森小路', '千林', '滝井', '土居', '守口市', '西三荘', '門真市', '古川橋', '大和田', '萱島', '寝屋川市', '香里園', '光善寺', '枚方公園', '枚方市', '御殿山', '牧野', '樟葉', '橋本', '石清水八幡宮', '淀', '中書島', '伏見桃山', '丹波橋', '墨染', '藤森', '龍谷大前深草', '伏見稲荷', '鳥羽街道', '東福寺', '七条', '清水五条', '祇園四条', '三条',
    ], {
      '淀屋橋': { isMajor: true, transfers: ['Osaka Metro御堂筋線'] },
      '北浜': { transfers: ['Osaka Metro堺筋線'] },
      '天満橋': { isMajor: true, transfers: ['京阪中之島線', 'Osaka Metro谷町線'] },
      '京橋': { isMajor: true, transfers: ['JR大阪環状線', 'JR東西線', 'JR学研都市線', 'Osaka Metro長堀鶴見緑地線'] },
      '門真市': { transfers: ['大阪モノレール本線'] },
      '萱島': { isMajor: true },
      '枚方市': { isMajor: true, transfers: ['京阪交野線'] },
      '樟葉': { isMajor: true },
      '石清水八幡宮': { transfers: ['石清水八幡宮参道ケーブル'] },
      '中書島': { isMajor: true, transfers: ['京阪宇治線'] },
      '丹波橋': { isMajor: true, transfers: ['近鉄京都線'] },
      '東福寺': { transfers: ['JR奈良線'] },
      '七条': { isMajor: true },
      '祇園四条': { isMajor: true },
      '三条': { isMajor: true, transfers: ['京阪鴨東線', '京都市営地下鉄東西線'] },
    }),
  },
  {
    ...KEIHAN_BASE, lineId: 'keihan_oto', name: '京阪鴨東線', shortName: '鴨東線', lineColor: '#005bac',
    directionNames: { inbound: '三条・淀屋橋方面', outbound: '出町柳方面', inboundFull: '三条・枚方市・淀屋橋・中之島方面', outboundFull: '出町柳方面', inboundShort: '上り（三条方面）', outboundShort: '下り（出町柳方面）' },
    osmBbox: [35.00, 135.76, 35.04, 135.78], osmHints: ['鴨東線', '京阪'],
    yahoo: { railKeywords: ['鴨東線', '京阪本線'], companyKeywords: ['京阪'], inboundKeywords: ['淀屋橋', '中之島', '三条', '枚方市', '樟葉', '淀', '萱島'], outboundKeywords: ['出町柳'] },
    stations: mkStations('KHO', ['三条', '神宮丸太町', '出町柳'], {
      '三条': { isMajor: true, transfers: ['京阪本線', '京都市営地下鉄東西線'] },
      '出町柳': { isMajor: true, transfers: ['叡山電鉄叡山本線'] },
    }),
  },
  {
    ...KEIHAN_BASE, lineId: 'keihan_nakanoshima', name: '京阪中之島線', shortName: '中之島線', lineColor: '#005bac',
    directionNames: { inbound: '中之島方面', outbound: '天満橋・枚方市・出町柳方面', inboundFull: '中之島方面', outboundFull: '天満橋・京橋・萱島・枚方市・出町柳方面', inboundShort: '上り（中之島方面）', outboundShort: '下り（天満橋方面）' },
    osmBbox: [34.68, 135.48, 34.70, 135.53], osmHints: ['中之島線', '京阪'],
    yahoo: { railKeywords: ['中之島線'], companyKeywords: ['京阪'], inboundKeywords: ['中之島'], outboundKeywords: ['萱島', '枚方市', '樟葉', '出町柳', '三条', '天満橋'] },
    stations: mkStations('KHN', ['中之島', '渡辺橋', '大江橋', 'なにわ橋', '天満橋'], {
      '中之島': { isMajor: true },
      '天満橋': { isMajor: true, transfers: ['京阪本線', 'Osaka Metro谷町線'] },
    }),
  },
  {
    ...KEIHAN_BASE, lineId: 'keihan_uji', name: '京阪宇治線', shortName: '宇治線', lineColor: '#005bac', defaultCars: 4, avgSpeedKmh: 45,
    directionNames: { inbound: '中書島方面', outbound: '宇治方面', inboundFull: '中書島方面', outboundFull: '六地蔵・宇治方面', inboundShort: '上り（中書島方面）', outboundShort: '下り（宇治方面）' },
    osmBbox: [34.88, 135.75, 34.94, 135.82], osmHints: ['宇治線', '京阪'],
    yahoo: { railKeywords: ['宇治線'], companyKeywords: ['京阪'], inboundKeywords: ['中書島', '淀屋橋'], outboundKeywords: ['宇治'] },
    stations: mkStations('KHU', ['中書島', '観月橋', '桃山南口', '六地蔵', '木幡', '黄檗', '三室戸', '宇治'], {
      '中書島': { isMajor: true, transfers: ['京阪本線'] },
      '六地蔵': { transfers: ['JR奈良線', '京都市営地下鉄東西線'] },
      '宇治': { isMajor: true },
    }),
  },
  {
    ...KEIHAN_BASE, lineId: 'keihan_katano', name: '京阪交野線', shortName: '交野線', lineColor: '#005bac', defaultCars: 4, avgSpeedKmh: 45,
    directionNames: { inbound: '枚方市方面', outbound: '私市方面', inboundFull: '枚方市方面', outboundFull: '交野市・私市方面', inboundShort: '上り（枚方市方面）', outboundShort: '下り（私市方面）' },
    osmBbox: [34.75, 135.64, 34.82, 135.71], osmHints: ['交野線', '京阪'],
    yahoo: { railKeywords: ['交野線'], companyKeywords: ['京阪'], inboundKeywords: ['枚方市'], outboundKeywords: ['私市'] },
    stations: mkStations('KHK', ['枚方市', '宮之阪', '星ヶ丘', '村野', '郡津', '交野市', '河内森', '私市'], {
      '枚方市': { isMajor: true, transfers: ['京阪本線'] },
      '河内森': { transfers: ['JR学研都市線'] },
      '私市': { isMajor: true },
    }),
  },
  {
    ...KEIHAN_BASE, lineId: 'keihan_keishin', name: '京阪京津線', shortName: '京津線', lineColor: '#00a0e9', defaultCars: 4, avgSpeedKmh: 36,
    directionNames: { inbound: '御陵・太秦天神川方面', outbound: 'びわ湖浜大津方面', inboundFull: '御陵・京都市役所前・太秦天神川方面', outboundFull: 'びわ湖浜大津方面', inboundShort: '上り（御陵方面）', outboundShort: '下り（びわ湖浜大津方面）' },
    osmBbox: [34.98, 135.79, 35.02, 135.88], osmHints: ['京津線', '京阪'],
    yahoo: { railKeywords: ['京津線'], companyKeywords: ['京阪'], inboundKeywords: ['太秦天神川', '京都市役所前', '御陵', '四宮'], outboundKeywords: ['びわ湖浜大津', '浜大津', '四宮'] },
    stations: mkStations('OT', ['御陵', '京阪山科', '四宮', '追分', '大谷', '上栄町', 'びわ湖浜大津'], {
      '御陵': { isMajor: true, transfers: ['京都市営地下鉄東西線'] },
      '京阪山科': { isMajor: true, transfers: ['JR琵琶湖線', 'JR湖西線', '京都市営地下鉄東西線'] },
      'びわ湖浜大津': { isMajor: true, transfers: ['京阪石山坂本線'] },
    }),
  },
  {
    ...KEIHAN_BASE, lineId: 'keihan_ishiyama_sakamoto', name: '京阪石山坂本線', shortName: '石山坂本線', lineColor: '#00a0e9', defaultCars: 2, avgSpeedKmh: 30,
    directionNames: { inbound: '石山寺方面', outbound: 'びわ湖浜大津・坂本比叡山口方面', inboundFull: '石山寺方面', outboundFull: 'びわ湖浜大津・坂本比叡山口方面', inboundShort: '上り（石山寺方面）', outboundShort: '下り（坂本比叡山口方面）' },
    osmBbox: [34.96, 135.84, 35.08, 135.92], osmHints: ['石山坂本線', '京阪'],
    yahoo: { railKeywords: ['石山坂本線'], companyKeywords: ['京阪'], inboundKeywords: ['石山寺', '京阪石山', '近江神宮前'], outboundKeywords: ['坂本比叡山口', '坂本', '近江神宮前', '四宮'] },
    stations: mkStations('OTI', ['石山寺', '唐橋前', '京阪石山', '粟津', '瓦ヶ浜', '中ノ庄', '膳所本町', '錦', '京阪膳所', '石場', '島ノ関', 'びわ湖浜大津', '三井寺', '大津市役所前', '京阪大津京', '近江神宮前', '南滋賀', '滋賀里', '穴太', '松ノ馬場', '坂本比叡山口'], {
      '石山寺': { isMajor: true },
      '京阪石山': { isMajor: true, transfers: ['JR琵琶湖線'] },
      '京阪膳所': { transfers: ['JR琵琶湖線'] },
      'びわ湖浜大津': { isMajor: true, transfers: ['京阪京津線'] },
      '京阪大津京': { transfers: ['JR湖西線'] },
      '坂本比叡山口': { isMajor: true, transfers: ['坂本ケーブル'] },
    }),
  },
  {
    ...KEIHAN_BASE, lineId: 'keihan_cable', name: '石清水八幡宮参道ケーブル', shortName: '参道ケーブル', lineColor: '#e65100', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 8, endHour: 18, intervalMin: 15, runSeconds: 180, dwellSeconds: 120 },
    directionNames: { inbound: 'ケーブル八幡宮口方面', outbound: 'ケーブル八幡宮山上方面', inboundFull: 'ケーブル八幡宮口方面', outboundFull: 'ケーブル八幡宮山上方面', inboundShort: '上り（八幡宮口方面）', outboundShort: '下り（八幡宮山上方面）' },
    osmBbox: [34.87, 135.69, 34.89, 135.71], osmHints: ['石清水', '男山', '鋼索線', '京阪'],
    stations: mkStations('KHC', ['ケーブル八幡宮口', 'ケーブル八幡宮山上'], {
      'ケーブル八幡宮口': { lat: 34.8837, lng: 135.7014, isMajor: true, transfers: ['京阪本線'] },
      'ケーブル八幡宮山上': { lat: 34.8794, lng: 135.6996, isMajor: true },
    }),
  },
];

module.exports = { WAVE5_OTHER4_SPECS };
