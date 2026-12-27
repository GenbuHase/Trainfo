// Wave 5 (前半): 近畿日本鉄道（近鉄）全23路線
function mkStations(prefix, names, extra = {}) {
  return names.map((name, i) => ({
    id: `${prefix}-${String(i + 1).padStart(2, '0')}`,
    name,
    ...(extra[name] || {}),
  }));
}

const KINTETSU_TYPES = {
  local: { key: 'local', name: '普通', nameEn: 'Local', shortName: '普通', color: '#475569', textColor: '#ffffff', bgColor: '#475569', borderColor: '#334155' },
  section_semi_exp: { key: 'section_semi_exp', name: '区間準急', nameEn: 'Section Semi Express', shortName: '区準', color: '#22c55e', textColor: '#ffffff', bgColor: '#22c55e', borderColor: '#16a34a' },
  semi_exp: { key: 'semi_exp', name: '準急', nameEn: 'Semi Express', shortName: '準急', color: '#16a34a', textColor: '#ffffff', bgColor: '#16a34a', borderColor: '#15803d' },
  section_exp: { key: 'section_exp', name: '区間急行', nameEn: 'Section Express', shortName: '区急', color: '#f39800', textColor: '#ffffff', bgColor: '#f39800', borderColor: '#d97706' },
  express: { key: 'express', name: '急行', nameEn: 'Express', shortName: '急行', color: '#e65100', textColor: '#ffffff', bgColor: '#e65100', borderColor: '#c2410c' },
  rapid_exp: { key: 'rapid_exp', name: '快速急行', nameEn: 'Rapid Express', shortName: '快急', color: '#c8102e', textColor: '#ffffff', bgColor: '#c8102e', borderColor: '#9b0c23' },
  limited_exp: { key: 'limited_exp', name: '特急', nameEn: 'Limited Express', shortName: '特急', color: '#d97706', textColor: '#ffffff', bgColor: '#d97706', borderColor: '#b45309' },
};

const KINTETSU_MAP = {
  '特急': 'limited_exp',
  'しまかぜ': 'limited_exp',
  'ひのとり': 'limited_exp',
  'アーバンライナー': 'limited_exp',
  '青の交響曲': 'limited_exp',
  'あをによし': 'limited_exp',
  '伊勢志摩ライナー': 'limited_exp',
  '快速急行': 'rapid_exp',
  '急行': 'express',
  '区間急行': 'section_exp',
  '準急': 'semi_exp',
  '区間準急': 'section_semi_exp',
  '普通': 'local',
  '各駅停車': 'local',
};

const BASE = {
  operator: '近畿日本鉄道',
  trainTypes: KINTETSU_TYPES,
  trainTypeMap: KINTETSU_MAP,
  defaultCars: 6,
  avgSpeedKmh: 62,
};

const WAVE5_KINTETSU_SPECS = [
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_namba', name: '近鉄難波線', shortName: '難波線', lineColor: '#c8102e',
    directionNames: { inbound: '大阪難波・神戸三宮方面', outbound: '大阪上本町・近鉄奈良方面', inboundFull: '大阪難波・尼崎・神戸三宮方面', outboundFull: '大阪上本町・布施・近鉄奈良・伊勢中川方面', inboundShort: '上り（大阪難波方面）', outboundShort: '下り（大阪上本町方面）' },
    osmBbox: [34.655, 135.490, 34.675, 135.530], osmHints: ['近鉄難波線', '近畿日本鉄道'],
    yahoo: { railKeywords: ['難波線', '奈良線'], excludeKeywords: ['阪神'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['大阪難波', '難波', '尼崎', '三宮', '東花園'], outboundKeywords: ['奈良', '大阪上本町', '上本町', '名古屋', '賢島', '鳥羽', '宇治山田', '五十鈴川', '生駒', '大和西大寺', '東生駒', '東花園'] },
    stations: mkStations('KNA', ['大阪難波', '近鉄日本橋', '大阪上本町'], {
      '大阪難波': { isMajor: true, transfers: ['阪神なんば線', 'Osaka Metro御堂筋線', 'Osaka Metro四つ橋線', 'Osaka Metro千日前線', '南海本線', '南海高野線', 'JR大和路線'] },
      '近鉄日本橋': { isMajor: true, transfers: ['Osaka Metro堺筋線', 'Osaka Metro千日前線'] },
      '大阪上本町': { isMajor: true, transfers: ['近鉄大阪線', 'Osaka Metro谷町線', 'Osaka Metro千日前線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_nara', name: '近鉄奈良線', shortName: '奈良線', lineColor: '#c8102e',
    directionNames: { inbound: '布施・大阪難波方面', outbound: '生駒・近鉄奈良方面', inboundFull: '布施・大阪上本町・大阪難波・神戸三宮方面', outboundFull: '生駒・大和西大寺・近鉄奈良方面', inboundShort: '上り（大阪難波方面）', outboundShort: '下り（近鉄奈良方面）' },
    osmBbox: [34.65, 135.55, 34.71, 135.84], osmHints: ['近鉄奈良線', '近畿日本鉄道'],
    yahoo: { railKeywords: ['近鉄奈良線', '奈良線'], excludeKeywords: ['JR', 'ＪＲ'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['大阪難波', '難波', '尼崎', '三宮', '東花園', '石切', '布施'], outboundKeywords: ['近鉄奈良', '奈良', '大和西大寺', '東生駒', '生駒', '東花園', '瓢箪山'] },
    stations: mkStations('KNR', ['布施', '河内永和', '河内小阪', '八戸ノ里', '若江岩田', '河内花園', '東花園', '瓢箪山', '枚岡', '額田', '石切', '生駒', '東生駒', '富雄', '学園前', '菖蒲池', '大和西大寺', '新大宮', '近鉄奈良'], {
      '布施': { isMajor: true, transfers: ['近鉄大阪線'] },
      '河内永和': { transfers: ['JRおおさか東線'] },
      '生駒': { isMajor: true, transfers: ['近鉄生駒線', '近鉄けいはんな線', '生駒ケーブル'] },
      '大和西大寺': { isMajor: true, transfers: ['近鉄京都線', '近鉄橿原線'] },
      '近鉄奈良': { isMajor: true },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_osaka', name: '近鉄大阪線', shortName: '大阪線', lineColor: '#005bac',
    directionNames: { inbound: '大阪上本町方面', outbound: '大和八木・名張・伊勢中川方面', inboundFull: '布施・鶴橋・大阪上本町方面', outboundFull: '大和八木・榛原・名張・伊勢中川方面', inboundShort: '上り（大阪上本町方面）', outboundShort: '下り（伊勢中川方面）' },
    osmBbox: [34.48, 135.51, 34.71, 136.50], osmHints: ['近鉄大阪線', '近畿日本鉄道'],
    wayFilter: (w) => /大阪線/.test(w.tags?.name || '') && !/南大阪/.test(w.tags?.name || ''),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['近鉄大阪線', '大阪線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['大阪上本町', '上本町', '大阪難波', '高安', '河内国分', '大和朝倉', '名張', '五位堂'], outboundKeywords: ['伊勢中川', '名古屋', '宇治山田', '鳥羽', '五十鈴川', '賢島', '青山町', '名張', '榛原', '大和八木', '五位堂', '河内国分', '高安'] },
    stations: mkStations('KDO', [
      '大阪上本町', '鶴橋', '今里', '布施', '俊徳道', '長瀬', '弥刀', '久宝寺口', '近鉄八尾', '河内山本', '高安', '恩智', '法善寺', '堅下', '安堂', '河内国分', '大阪教育大前', '関屋', '二上', '近鉄下田', '五位堂', '築山', '大和高田', '松塚', '真菅', '大和八木', '耳成', '大福', '桜井', '大和朝倉', '長谷寺', '榛原', '室生口大野', '三本松', '赤目口', '名張', '桔梗が丘', '美旗', '伊賀神戸', '青山町', '伊賀上津', '西青山', '東青山', '榊原温泉口', '大三', '伊勢石橋', '川合高岡', '伊勢中川',
    ], {
      '大阪上本町': { isMajor: true, transfers: ['近鉄難波線', 'Osaka Metro谷町線', 'Osaka Metro千日前線'] },
      '鶴橋': { isMajor: true, transfers: ['JR大阪環状線', 'Osaka Metro千日前線'] },
      '布施': { isMajor: true, transfers: ['近鉄奈良線'] },
      '河内山本': { transfers: ['近鉄信貴線'] },
      '河内国分': { isMajor: true },
      '五位堂': { isMajor: true },
      '大和八木': { isMajor: true, transfers: ['近鉄橿原線'] },
      '桜井': { transfers: ['JR万葉まほろば線'] },
      '榛原': { isMajor: true },
      '名張': { isMajor: true },
      '伊賀神戸': { transfers: ['伊賀鉄道伊賀線'] },
      '伊勢中川': { isMajor: true, transfers: ['近鉄名古屋線', '近鉄山田線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_shigi', name: '近鉄信貴線', shortName: '信貴線', lineColor: '#005bac', defaultCars: 2, avgSpeedKmh: 38,
    directionNames: { inbound: '河内山本方面', outbound: '信貴山口方面', inboundFull: '河内山本方面', outboundFull: '信貴山口方面', inboundShort: '上り（河内山本方面）', outboundShort: '下り（信貴山口方面）' },
    osmBbox: [34.61, 135.61, 34.64, 135.66], osmHints: ['信貴線', '近鉄'],
    yahoo: { railKeywords: ['信貴線'], excludeKeywords: ['西信貴'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['河内山本'], outboundKeywords: ['信貴山口'] },
    stations: mkStations('KJS', ['河内山本', '服部川', '信貴山口'], {
      '河内山本': { isMajor: true, transfers: ['近鉄大阪線'] },
      '信貴山口': { isMajor: true, transfers: ['近鉄西信貴ケーブル'] },
    }),
  },
  // 近鉄 東海エリア6路線
  {
    ...BASE, area: 'tokai', lineId: 'kintetsu_nagoya', name: '近鉄名古屋線', shortName: '近鉄名古屋線', lineColor: '#005bac',
    directionNames: { inbound: '近鉄名古屋方面', outbound: '近鉄四日市・津・伊勢中川方面', inboundFull: '桑名・近鉄名古屋方面', outboundFull: '近鉄四日市・津・伊勢中川・宇治山田方面', inboundShort: '上り（近鉄名古屋方面）', outboundShort: '下り（伊勢中川方面）' },
    osmBbox: [34.62, 136.47, 35.18, 136.90], osmHints: ['近鉄名古屋線', '近畿日本鉄道'],
    yahoo: { railKeywords: ['近鉄名古屋線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['名古屋', '四日市', '桑名', '富吉', '津新町'], outboundKeywords: ['伊勢中川', '宇治山田', '鳥羽', '賢島', '五十鈴川', '松阪', '津新町', '津', '白子', '四日市', '大阪難波'] },
    stations: mkStations('KEN', [
      '近鉄名古屋', '米野', '黄金', '烏森', '近鉄八田', '伏屋', '戸田', '近鉄蟹江', '富吉', '佐古木', '近鉄弥富', '近鉄長島', '桑名', '益生', '伊勢朝日', '川越富洲原', '近鉄富田', '霞ヶ浦', '阿倉川', '川原町', '近鉄四日市', '新正', '海山道', '塩浜', '北楠', '楠', '長太ノ浦', '箕田', '伊勢若松', '千代崎', '白子', '鼓ヶ浦', '磯山', '千里', '豊津上野', '白塚', '高田本山', '江戸橋', '津', '津新町', '南が丘', '久居', '桃園', '伊勢中川',
    ], {
      '近鉄名古屋': { lat: 35.1695, lng: 136.8832, isMajor: true, transfers: ['JR東海道新幹線', 'JR東海道本線（豊橋～米原）', 'JR中央本線（名古屋～塩尻）', 'JR関西本線（名古屋～亀山）', '名古屋市営地下鉄東山線', '名古屋市営地下鉄桜通線', 'あおなみ線', '名鉄名古屋本線'] },
      '近鉄蟹江': { isMajor: true },
      '近鉄弥富': { transfers: ['JR関西本線（名古屋～亀山）', '名鉄尾西線'] },
      '桑名': { isMajor: true, transfers: ['JR関西本線（名古屋～亀山）', '養老鉄道養老線', '三岐鉄道北勢線'] },
      '近鉄富田': { isMajor: true, transfers: ['三岐鉄道三岐線'] },
      '近鉄四日市': { isMajor: true, transfers: ['近鉄湯の山線', '四日市あすなろう鉄道内部線'] },
      '伊勢若松': { isMajor: true, transfers: ['近鉄鈴鹿線'] },
      '白子': { isMajor: true },
      '津': { isMajor: true, transfers: ['JR紀勢本線（亀山～新宮）', '伊勢鉄道伊勢線'] },
      '伊勢中川': { isMajor: true, transfers: ['近鉄大阪線', '近鉄山田線'] },
    }),
  },
  {
    ...BASE, area: 'tokai', lineId: 'kintetsu_yunoyama', name: '近鉄湯の山線', shortName: '湯の山線', lineColor: '#005bac', defaultCars: 3, avgSpeedKmh: 44,
    directionNames: { inbound: '近鉄四日市方面', outbound: '湯の山温泉方面', inboundFull: '近鉄四日市方面', outboundFull: '湯の山温泉方面', inboundShort: '上り（近鉄四日市方面）', outboundShort: '下り（湯の山温泉方面）' },
    osmBbox: [34.96, 136.46, 35.02, 136.63], osmHints: ['湯の山線', '近鉄'],
    yahoo: { railKeywords: ['湯の山線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['四日市'], outboundKeywords: ['湯の山温泉'] },
    stations: mkStations('KKY', ['近鉄四日市', '中川原', '伊勢松本', '伊勢川島', '高角', '桜', '菰野', '中菰野', '大羽根園', '湯の山温泉'], {
      '近鉄四日市': { isMajor: true, transfers: ['近鉄名古屋線', '四日市あすなろう鉄道内部線'] },
      '湯の山温泉': { isMajor: true },
    }),
  },
  {
    ...BASE, area: 'tokai', lineId: 'kintetsu_suzuka', name: '近鉄鈴鹿線', shortName: '鈴鹿線', lineColor: '#005bac', defaultCars: 3, avgSpeedKmh: 46,
    directionNames: { inbound: '伊勢若松方面', outbound: '平田町方面', inboundFull: '伊勢若松・近鉄四日市方面', outboundFull: '鈴鹿市・平田町方面', inboundShort: '上り（伊勢若松方面）', outboundShort: '下り（平田町方面）' },
    osmBbox: [34.86, 136.53, 34.91, 136.64], osmHints: ['鈴鹿線', '近鉄'],
    yahoo: { railKeywords: ['鈴鹿線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['伊勢若松', '四日市'], outboundKeywords: ['平田町'] },
    stations: mkStations('KLS', ['伊勢若松', '柳', '鈴鹿市', '三日市', '平田町'], {
      '伊勢若松': { isMajor: true, transfers: ['近鉄名古屋線'] },
      '平田町': { isMajor: true },
    }),
  },
  {
    ...BASE, area: 'tokai', lineId: 'kintetsu_yamada', name: '近鉄山田線', shortName: '山田線', lineColor: '#00a0e9',
    directionNames: { inbound: '伊勢中川方面', outbound: '伊勢市・宇治山田方面', inboundFull: '伊勢中川・近鉄名古屋・大阪上本町方面', outboundFull: '松阪・伊勢市・宇治山田・鳥羽・賢島方面', inboundShort: '上り（伊勢中川方面）', outboundShort: '下り（宇治山田方面）' },
    osmBbox: [34.48, 136.47, 34.65, 136.74], osmHints: ['山田線', '近鉄'],
    yahoo: { railKeywords: ['近鉄山田線', '山田線'], excludeKeywords: ['JR', 'ＪＲ'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['名古屋', '大阪', '伊勢中川', '名張', '松阪', '明星', '白塚'], outboundKeywords: ['宇治山田', '鳥羽', '賢島', '五十鈴川', '松阪', '明星'] },
    stations: mkStations('KMY', ['伊勢中川', '伊勢中原', '松ヶ崎', '松阪', '東松阪', '櫛田', '漕代', '斎宮', '明星', '明野', '小俣', '宮町', '伊勢市', '宇治山田'], {
      '伊勢中川': { isMajor: true, transfers: ['近鉄大阪線', '近鉄名古屋線'] },
      '松阪': { isMajor: true, transfers: ['JR紀勢本線（亀山～新宮）', 'JR名松線'] },
      '伊勢市': { isMajor: true, transfers: ['JR参宮線'] },
      '宇治山田': { isMajor: true, transfers: ['近鉄鳥羽線'] },
    }),
  },
  {
    ...BASE, area: 'tokai', lineId: 'kintetsu_toba', name: '近鉄鳥羽線', shortName: '鳥羽線', lineColor: '#00a0e9',
    directionNames: { inbound: '宇治山田・松阪方面', outbound: '鳥羽・賢島方面', inboundFull: '宇治山田・伊勢中川・名古屋・大阪方面', outboundFull: '鳥羽・賢島方面', inboundShort: '上り（宇治山田方面）', outboundShort: '下り（鳥羽方面）' },
    osmBbox: [34.46, 136.70, 34.51, 136.86], osmHints: ['鳥羽線', '近鉄'],
    yahoo: { railKeywords: ['鳥羽線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['名古屋', '大阪', '宇治山田', '五十鈴川', '伊勢中川', '松阪', '白塚', '京都'], outboundKeywords: ['鳥羽', '賢島', '五十鈴川', '宇治山田'] },
    stations: mkStations('KMT', ['宇治山田', '五十鈴川', '朝熊', '池の浦', '鳥羽'], {
      '宇治山田': { isMajor: true, transfers: ['近鉄山田線'] },
      '五十鈴川': { isMajor: true },
      '鳥羽': { isMajor: true, transfers: ['JR参宮線', '近鉄志摩線'] },
    }),
  },
  {
    ...BASE, area: 'tokai', lineId: 'kintetsu_shima', name: '近鉄志摩線', shortName: '志摩線', lineColor: '#00a0e9', defaultCars: 2, avgSpeedKmh: 50,
    directionNames: { inbound: '鳥羽方面', outbound: '鵜方・賢島方面', inboundFull: '鳥羽・宇治山田・名古屋・大阪方面', outboundFull: '志摩磯部・鵜方・賢島方面', inboundShort: '上り（鳥羽方面）', outboundShort: '下り（賢島方面）' },
    osmBbox: [34.29, 136.78, 34.50, 136.87], osmHints: ['志摩線', '近鉄'],
    yahoo: { railKeywords: ['志摩線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['鳥羽', '名古屋', '大阪', '京都', '白塚', '伊勢中川'], outboundKeywords: ['賢島', '鵜方', '志摩磯部'] },
    stations: mkStations('KMS', ['鳥羽', '中之郷', '志摩赤崎', '船津', '加茂', '松尾', '白木', '五知', '沓掛', '上之郷', '志摩磯部', '穴川', '志摩横山', '鵜方', '志摩神明', '賢島'], {
      '鳥羽': { isMajor: true, transfers: ['近鉄鳥羽線', 'JR参宮線'] },
      '志摩磯部': { isMajor: true },
      '鵜方': { isMajor: true },
      '賢島': { isMajor: true },
    }),
  },
  // 近鉄 京都・橿原・天理・田原本・生駒・けいはんな
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_kyoto', name: '近鉄京都線', shortName: '京都線', lineColor: '#f39800',
    directionNames: { inbound: '京都方面', outbound: '大和西大寺方面', inboundFull: '竹田・京都・国際会館方面', outboundFull: '新田辺・大和西大寺・橿原神宮前・近鉄奈良方面', inboundShort: '上り（京都方面）', outboundShort: '下り（大和西大寺方面）' },
    osmBbox: [34.68, 135.74, 34.99, 135.81], osmHints: ['近鉄京都線', '近畿日本鉄道'],
    yahoo: { railKeywords: ['近鉄京都線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['京都', '国際会館', '新田辺', '竹田', '宮津'], outboundKeywords: ['大和西大寺', '橿原神宮前', '近鉄奈良', '奈良', '天理', '新田辺', '賢島', '宮津', '伊勢中川'] },
    stations: mkStations('KBK', [
      '京都', '東寺', '十条', '上鳥羽口', '竹田', '伏見', '近鉄丹波橋', '桃山御陵前', '向島', '小倉', '伊勢田', '大久保', '久津川', '寺田', '富野荘', '新田辺', '興戸', '三山木', '近鉄宮津', '狛田', '新祝園', '木津川台', '山田川', '高の原', '平城', '大和西大寺',
    ], {
      '京都': { lat: 34.9852, lng: 135.7586, isMajor: true, transfers: ['JR東海道新幹線', 'JR琵琶湖線', 'JR京都線', 'JR奈良線', 'JR嵯峨野線', '京都市営地下鉄烏丸線'] },
      '竹田': { isMajor: true, transfers: ['京都市営地下鉄烏丸線'] },
      '近鉄丹波橋': { isMajor: true, transfers: ['京阪本線'] },
      '大久保': { isMajor: true },
      '新田辺': { isMajor: true },
      '新祝園': { transfers: ['JR学研都市線'] },
      '大和西大寺': { isMajor: true, transfers: ['近鉄奈良線', '近鉄橿原線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_kashihara', name: '近鉄橿原線', shortName: '橿原線', lineColor: '#f39800', defaultCars: 4,
    directionNames: { inbound: '大和西大寺・京都方面', outbound: '大和八木・橿原神宮前方面', inboundFull: '大和西大寺・京都方面', outboundFull: '平端・大和八木・橿原神宮前方面', inboundShort: '上り（大和西大寺方面）', outboundShort: '下り（橿原神宮前方面）' },
    osmBbox: [34.47, 135.77, 34.70, 135.81], osmHints: ['橿原線', '近鉄'],
    wayFilter: (w) => /橿原線/.test(w.tags?.name || ''),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['橿原線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['大和西大寺', '京都', '国際会館', '新田辺', '平端'], outboundKeywords: ['橿原神宮前', '大和八木', '天理', '吉野', '伊勢中川', '賢島'] },
    stations: mkStations('KBH2', ['大和西大寺', '尼ヶ辻', '西ノ京', '九条', '近鉄郡山', '筒井', '平端', 'ファミリー公園前', '結崎', '石見', '田原本', '笠縫', '新ノ口', '大和八木', '八木西口', '畝傍御陵前', '橿原神宮前'], {
      '大和西大寺': { isMajor: true, transfers: ['近鉄奈良線', '近鉄京都線'] },
      '平端': { isMajor: true, transfers: ['近鉄天理線'] },
      '田原本': { transfers: ['近鉄田原本線'] },
      '大和八木': { isMajor: true, transfers: ['近鉄大阪線'] },
      '橿原神宮前': { isMajor: true, transfers: ['近鉄南大阪線', '近鉄吉野線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_tenri', name: '近鉄天理線', shortName: '天理線', lineColor: '#f39800', defaultCars: 4, avgSpeedKmh: 45,
    directionNames: { inbound: '平端・大和西大寺・京都方面', outbound: '天理方面', inboundFull: '平端・大和西大寺・京都方面', outboundFull: '天理方面', inboundShort: '上り（平端方面）', outboundShort: '下り（天理方面）' },
    osmBbox: [34.59, 135.77, 34.62, 135.84], osmHints: ['天理線', '近鉄'],
    yahoo: { railKeywords: ['天理線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['平端', '大和西大寺', '京都', '橿原神宮前'], outboundKeywords: ['天理'] },
    stations: mkStations('KHT', ['平端', '二階堂', '前栽', '天理'], {
      '平端': { isMajor: true, transfers: ['近鉄橿原線'] },
      '天理': { isMajor: true, transfers: ['JR万葉まほろば線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_tawaramoto', name: '近鉄田原本線', shortName: '田原本線', lineColor: '#16a34a', defaultCars: 3, avgSpeedKmh: 42,
    directionNames: { inbound: '新王寺方面', outbound: '西田原本方面', inboundFull: '新王寺方面', outboundFull: '西田原本方面', inboundShort: '上り（新王寺方面）', outboundShort: '下り（西田原本方面）' },
    osmBbox: [34.54, 135.69, 34.60, 135.81], osmHints: ['田原本線', '近鉄'],
    yahoo: { railKeywords: ['田原本線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['新王寺'], outboundKeywords: ['西田原本'] },
    stations: mkStations('KIT', ['新王寺', '大輪田', '佐味田川', '池部', '箸尾', '但馬', '黒田', '西田原本'], {
      '新王寺': { isMajor: true, transfers: ['JR大和路線', 'JR和歌山線', '近鉄生駒線'] },
      '西田原本': { isMajor: true, transfers: ['近鉄橿原線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_ikoma', name: '近鉄生駒線', shortName: '生駒線', lineColor: '#c8102e', defaultCars: 4, avgSpeedKmh: 44,
    directionNames: { inbound: '生駒方面', outbound: '王寺方面', inboundFull: '生駒方面', outboundFull: '東山・王寺方面', inboundShort: '上り（生駒方面）', outboundShort: '下り（王寺方面）' },
    osmBbox: [34.59, 135.68, 34.70, 135.72], osmHints: ['生駒線', '近鉄'],
    yahoo: { railKeywords: ['生駒線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['生駒', '東山'], outboundKeywords: ['王寺', '東山'] },
    stations: mkStations('KGI', ['生駒', '菜畑', '一分', '南生駒', '萩の台', '東山', '元山上口', '平群', '竜田川', '勢野北口', '信貴山下', '王寺'], {
      '生駒': { isMajor: true, transfers: ['近鉄奈良線', '近鉄けいはんな線', '生駒ケーブル'] },
      '王寺': { isMajor: true, transfers: ['JR大和路線', 'JR和歌山線', '近鉄田原本線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_keihanna', name: '近鉄けいはんな線', shortName: 'けいはんな線', lineColor: '#019a66', defaultCars: 6, avgSpeedKmh: 58,
    directionNames: { inbound: '長田・コスモスクエア方面', outbound: '生駒・学研奈良登美ヶ丘方面', inboundFull: '長田・本町・コスモスクエア・夢洲方面', outboundFull: '生駒・学研奈良登美ヶ丘方面', inboundShort: '上り（長田方面）', outboundShort: '下り（学研奈良登美ヶ丘方面）' },
    osmBbox: [34.67, 135.58, 34.73, 135.77], osmHints: ['けいはんな線', '近鉄'],
    yahoo: { railKeywords: ['けいはんな線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['長田', 'コスモスクエア', '夢洲', '生駒'], outboundKeywords: ['学研奈良登美', '生駒'] },
    stations: mkStations('KCK', ['長田', '荒本', '吉田', '新石切', '生駒', '白庭台', '学研北生駒', '学研奈良登美ヶ丘'], {
      '長田': { isMajor: true, transfers: ['Osaka Metro中央線'] },
      '生駒': { isMajor: true, transfers: ['近鉄奈良線', '近鉄生駒線', '生駒ケーブル'] },
      '学研奈良登美ヶ丘': { isMajor: true },
    }),
  },
  // 近鉄 南大阪線系統
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_minami_osaka', name: '近鉄南大阪線', shortName: '南大阪線', lineColor: '#16a34a',
    directionNames: { inbound: '大阪阿部野橋方面', outbound: '古市・橿原神宮前方面', inboundFull: '古市・藤井寺・大阪阿部野橋方面', outboundFull: '古市・尺土・橿原神宮前・吉野方面', inboundShort: '上り（大阪阿部野橋方面）', outboundShort: '下り（橿原神宮前方面）' },
    osmBbox: [34.47, 135.50, 34.66, 135.81], osmHints: ['南大阪線', '近鉄'],
    yahoo: { railKeywords: ['南大阪線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['大阪阿部野橋', '阿部野橋', '古市', '藤井寺'], outboundKeywords: ['橿原神宮前', '吉野', '古市', '河内長野', '御所', '尺土', '藤井寺'] },
    stations: mkStations('KFM', [
      '大阪阿部野橋', '河堀口', '北田辺', '今川', '針中野', '矢田', '河内天美', '布忍', '高見ノ里', '河内松原', '恵我ノ荘', '高鷲', '藤井寺', '土師ノ里', '道明寺', '古市', '駒ヶ谷', '上ノ太子', '二上山', '二上神社口', '当麻寺', '磐城', '尺土', '高田市', '浮孔', '坊城', '橿原神宮西口', '橿原神宮前',
    ], {
      '大阪阿部野橋': { isMajor: true, transfers: ['JR大阪環状線', 'JR大和路線', 'JR阪和線', 'Osaka Metro御堂筋線', 'Osaka Metro谷町線', '阪堺上町線'] },
      '道明寺': { transfers: ['近鉄道明寺線'] },
      '古市': { isMajor: true, transfers: ['近鉄長野線'] },
      '尺土': { isMajor: true, transfers: ['近鉄御所線'] },
      '橿原神宮前': { isMajor: true, transfers: ['近鉄橿原線', '近鉄吉野線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_domyoji', name: '近鉄道明寺線', shortName: '道明寺線', lineColor: '#16a34a', defaultCars: 2, avgSpeedKmh: 38,
    directionNames: { inbound: '道明寺方面', outbound: '柏原方面', inboundFull: '道明寺方面', outboundFull: '柏原方面', inboundShort: '上り（道明寺方面）', outboundShort: '下り（柏原方面）' },
    osmBbox: [34.56, 135.60, 34.59, 135.63], osmHints: ['道明寺線', '近鉄'],
    wayFilter: (w) => /道明寺線/.test(w.tags?.name || ''),
    strictLineGraph: true,
    snapGapMeters: 40,
    yahoo: { railKeywords: ['道明寺線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['道明寺'], outboundKeywords: ['柏原'] },
    stations: mkStations('KND', ['道明寺', '柏原南口', '柏原'], {
      '道明寺': { isMajor: true, transfers: ['近鉄南大阪線'] },
      '柏原': { isMajor: true, transfers: ['JR大和路線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_nagano', name: '近鉄長野線', shortName: '長野線', lineColor: '#16a34a', defaultCars: 4, avgSpeedKmh: 46,
    directionNames: { inbound: '古市・大阪阿部野橋方面', outbound: '河内長野方面', inboundFull: '古市・大阪阿部野橋方面', outboundFull: '富田林・河内長野方面', inboundShort: '上り（古市方面）', outboundShort: '下り（河内長野方面）' },
    osmBbox: [34.44, 135.56, 34.57, 135.63], osmHints: ['長野線', '近鉄'],
    yahoo: { railKeywords: ['長野線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['阿部野橋', '古市'], outboundKeywords: ['河内長野', '富田林'] },
    stations: mkStations('KON', ['古市', '喜志', '富田林', '富田林西口', '川西', '滝谷不動', '汐ノ宮', '河内長野'], {
      '古市': { isMajor: true, transfers: ['近鉄南大阪線'] },
      '富田林': { isMajor: true },
      '河内長野': { isMajor: true, transfers: ['南海高野線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_gose', name: '近鉄御所線', shortName: '御所線', lineColor: '#16a34a', defaultCars: 2, avgSpeedKmh: 40,
    directionNames: { inbound: '尺土方面', outbound: '近鉄御所方面', inboundFull: '尺土・大阪阿部野橋方面', outboundFull: '近鉄御所方面', inboundShort: '上り（尺土方面）', outboundShort: '下り（近鉄御所方面）' },
    osmBbox: [34.45, 135.72, 34.52, 135.75], osmHints: ['御所線', '近鉄'],
    yahoo: { railKeywords: ['御所線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['尺土', '阿部野橋'], outboundKeywords: ['御所'] },
    stations: mkStations('KPG', ['尺土', '近鉄新庄', '忍海', '近鉄御所'], {
      '尺土': { isMajor: true, transfers: ['近鉄南大阪線'] },
      '近鉄御所': { isMajor: true, transfers: ['JR和歌山線'] },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_yoshino', name: '近鉄吉野線', shortName: '吉野線', lineColor: '#16a34a', defaultCars: 4, avgSpeedKmh: 48,
    directionNames: { inbound: '橿原神宮前・大阪阿部野橋方面', outbound: '吉野方面', inboundFull: '橿原神宮前・大阪阿部野橋方面', outboundFull: '吉野口・下市口・吉野方面', inboundShort: '上り（橿原神宮前方面）', outboundShort: '下り（吉野方面）' },
    osmBbox: [34.36, 135.74, 34.49, 135.87], osmHints: ['吉野線', '近鉄'],
    yahoo: { railKeywords: ['吉野線'], companyKeywords: ['近畿日本鉄道', '近鉄'], inboundKeywords: ['橿原神宮前', '阿部野橋', '六田'], outboundKeywords: ['吉野', '六田', '壺阪山'] },
    stations: mkStations('KFY', ['橿原神宮前', '岡寺', '飛鳥', '壺阪山', '市尾', '葛', '吉野口', '薬水', '福神', '大阿太', '下市口', '越部', '六田', '大和上市', '吉野神宮', '吉野'], {
      '橿原神宮前': { isMajor: true, transfers: ['近鉄南大阪線', '近鉄橿原線'] },
      '吉野口': { transfers: ['JR和歌山線'] },
      '下市口': { isMajor: true },
      '吉野': { isMajor: true },
    }),
  },
  // 近鉄ケーブルカー（2線）
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_ikoma_cable', name: '近鉄生駒ケーブル', shortName: '生駒ケーブル', lineColor: '#e65100', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 6, endHour: 23, intervalMin: 20, runSeconds: 660, dwellSeconds: 120 },
    directionNames: { inbound: '鳥居前方面', outbound: '生駒山上方面', inboundFull: '鳥居前方面', outboundFull: '宝山寺・生駒山上方面', inboundShort: '上り（鳥居前方面）', outboundShort: '下り（生駒山上方面）' },
    osmBbox: [34.67, 135.66, 34.70, 135.71], osmHints: ['生駒鋼索', '生駒ケーブル'],
    stations: mkStations('KSY', ['鳥居前', '宝山寺', '梅屋敷', '霞ヶ丘', '生駒山上'], {
      '鳥居前': { lat: 34.6929, lng: 135.6976, isMajor: true, transfers: ['近鉄奈良線', '近鉄生駒線', '近鉄けいはんな線'] },
      '宝山寺': { isMajor: true },
      '生駒山上': { lat: 34.6789, lng: 135.6789, isMajor: true },
    }),
  },
  {
    ...BASE, area: 'kansai', lineId: 'kintetsu_nishishigi_cable', name: '近鉄西信貴ケーブル', shortName: '西信貴ケーブル', lineColor: '#005bac', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 8, endHour: 18, intervalMin: 30, runSeconds: 420, dwellSeconds: 120 },
    directionNames: { inbound: '信貴山口方面', outbound: '高安山方面', inboundFull: '信貴山口方面', outboundFull: '高安山方面', inboundShort: '上り（信貴山口方面）', outboundShort: '下り（高安山方面）' },
    osmBbox: [34.61, 135.64, 34.63, 135.67], osmHints: ['西信貴鋼索', '西信貴ケーブル'],
    stations: mkStations('KYS', ['信貴山口', '高安山'], {
      '信貴山口': { lat: 34.6190, lng: 135.6502, isMajor: true, transfers: ['近鉄信貴線'] },
      '高安山': { lat: 34.6177, lng: 135.6626, isMajor: true },
    }),
  },
];

module.exports = { WAVE5_KINTETSU_SPECS };
