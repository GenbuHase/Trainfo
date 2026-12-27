// Wave 7: 残りの鋼索鉄道（ケーブルカー）10路線（関東4・東北1・近畿5）
function mkStations(prefix, names, extra = {}) {
  return names.map((name, i) => ({
    id: `${prefix}-${String(i + 1).padStart(2, '0')}`,
    name,
    ...(extra[name] || {}),
  }));
}

const WAVE7_CABLE_SPECS = [
  // 関東4
  {
    lineId: 'tsukuba_cable', name: '筑波山ケーブルカー', shortName: '筑波山ケーブル', operator: '筑波観光鉄道', area: 'kanto',
    lineColor: '#d32f2f', accentColor: '#2e7d32', defaultCars: 1, avgSpeedKmh: 12,
    skipYahoo: true, staticTimetable: { startHour: 9, endHour: 17, intervalMin: 20, runSeconds: 480, dwellSeconds: 120 },
    directionNames: { inbound: '宮脇方面', outbound: '筑波山頂方面', inboundFull: '下り 宮脇方面', outboundFull: '上り 筑波山頂方面', inboundShort: '上り（宮脇方面）', outboundShort: '下り（筑波山頂方面）' },
    osmBbox: [36.21, 140.09, 36.23, 140.12], osmHints: ['筑波山ケーブル', '筑波観光'],
    stations: mkStations('TKC', ['宮脇', '筑波山頂'], {
      '宮脇': { lat: 36.2152, lng: 140.1018, isMajor: true },
      '筑波山頂': { lat: 36.2249, lng: 140.0992, isMajor: true },
    }),
  },
  {
    lineId: 'takao_cable', name: '高尾山ケーブルカー', shortName: '高尾山ケーブル', operator: '高尾登山電鉄', area: 'kanto',
    lineColor: '#2e7d32', accentColor: '#e65100', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 8, endHour: 18, intervalMin: 15, runSeconds: 360, dwellSeconds: 120 },
    directionNames: { inbound: '清滝方面', outbound: '高尾山方面', inboundFull: '下り 清滝方面', outboundFull: '上り 高尾山方面', inboundShort: '上り（清滝方面）', outboundShort: '下り（高尾山方面）' },
    osmBbox: [35.62, 139.25, 35.64, 139.28], osmHints: ['高尾登山', '高尾山ケーブル'],
    stations: mkStations('TAC', ['清滝', '高尾山'], {
      '清滝': { lat: 35.6311, lng: 139.2662, isMajor: true, transfers: ['京王高尾線'] },
      '高尾山': { lat: 35.6312, lng: 139.2564, isMajor: true },
    }),
  },
  {
    lineId: 'mitake_cable', name: '御岳山ケーブルカー', shortName: '御岳山ケーブル', operator: '御岳登山鉄道', area: 'kanto',
    lineColor: '#0073bc', accentColor: '#2e7d32', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 7, endHour: 18, intervalMin: 30, runSeconds: 360, dwellSeconds: 120 },
    directionNames: { inbound: '滝本方面', outbound: '御岳山方面', inboundFull: '下り 滝本方面', outboundFull: '上り 御岳山方面', inboundShort: '上り（滝本方面）', outboundShort: '下り（御岳山方面）' },
    osmBbox: [35.78, 139.15, 35.80, 139.18], osmHints: ['御岳登山', '御岳山ケーブル'],
    stations: mkStations('MTC', ['滝本', '御岳山'], {
      '滝本': { lat: 35.7924, lng: 139.1670, isMajor: true },
      '御岳山': { lat: 35.7851, lng: 139.1591, isMajor: true },
    }),
  },
  {
    lineId: 'oyama_cable', name: '大山ケーブルカー', shortName: '大山ケーブル', operator: '大山観光電鉄', area: 'kanto',
    lineColor: '#2e7d32', accentColor: '#d32f2f', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 9, endHour: 17, intervalMin: 20, runSeconds: 360, dwellSeconds: 120 },
    directionNames: { inbound: '大山ケーブル方面', outbound: '阿夫利神社方面', inboundFull: '下り 大山ケーブル方面', outboundFull: '上り 阿夫利神社方面', inboundShort: '上り（大山ケーブル方面）', outboundShort: '下り（阿夫利神社方面）' },
    osmBbox: [35.42, 139.22, 35.44, 139.26], osmHints: ['大山観光', '大山ケーブル'],
    stations: mkStations('OYC', ['大山ケーブル', '大山寺', '阿夫利神社'], {
      '大山ケーブル': { lat: 35.4262, lng: 139.2470, isMajor: true },
      '大山寺': { lat: 35.4293, lng: 139.2423 },
      '阿夫利神社': { lat: 35.4316, lng: 139.2392, isMajor: true },
    }),
  },
  // 東北1
  {
    lineId: 'seikan_tunnel_cable', name: '青函トンネル竜飛斜坑線', shortName: '竜飛斜坑線', operator: '青函トンネル記念館', area: 'tohoku',
    lineColor: '#005bac', accentColor: '#00a0e9', defaultCars: 1, avgSpeedKmh: 8,
    skipYahoo: true, staticTimetable: { startHour: 9, endHour: 16, intervalMin: 40, runSeconds: 540, dwellSeconds: 180 },
    directionNames: { inbound: '青函トンネル記念館方面', outbound: '体験坑道方面', inboundFull: '上り 青函トンネル記念館方面', outboundFull: '下り 体験坑道方面', inboundShort: '上り（記念館方面）', outboundShort: '下り（体験坑道方面）' },
    osmBbox: [41.24, 140.34, 41.27, 140.37], osmHints: ['青函トンネル', '竜飛斜坑'],
    stations: mkStations('STC', ['青函トンネル記念館', '体験坑道'], {
      '青函トンネル記念館': { lat: 41.2535, lng: 140.3547, isMajor: true },
      '体験坑道': { lat: 41.2584, lng: 140.3510, isMajor: true },
    }),
  },
  // 近畿5
  {
    lineId: 'hieizan_cable', name: '坂本ケーブル', shortName: '坂本ケーブル', operator: '比叡山鉄道', area: 'kansai',
    lineColor: '#8d5025', accentColor: '#ffcc00', defaultCars: 1, avgSpeedKmh: 12,
    skipYahoo: true, staticTimetable: { startHour: 8, endHour: 18, intervalMin: 30, runSeconds: 660, dwellSeconds: 120 },
    directionNames: { inbound: 'ケーブル坂本方面', outbound: 'ケーブル延暦寺方面', inboundFull: '下り ケーブル坂本方面', outboundFull: '上り ケーブル延暦寺方面', inboundShort: '上り（ケーブル坂本方面）', outboundShort: '下り（ケーブル延暦寺方面）' },
    osmBbox: [35.06, 135.83, 35.08, 135.87], osmHints: ['坂本ケーブル', '比叡山鉄道'],
    stations: mkStations('HIC', ['ケーブル坂本', 'ほうらい丘', 'もたて山', 'ケーブル延暦寺'], {
      'ケーブル坂本': { lat: 35.0719, lng: 135.8594, isMajor: true, transfers: ['京阪石山坂本線'] },
      'ケーブル延暦寺': { lat: 35.0684, lng: 135.8407, isMajor: true },
    }),
  },
  {
    lineId: 'kurama_cable', name: '鞍馬山鋼索鉄道', shortName: '鞍馬山ケーブル', operator: '鞍馬寺', area: 'kansai',
    lineColor: '#e65100', accentColor: '#ffcc00', defaultCars: 1, avgSpeedKmh: 8,
    skipYahoo: true, staticTimetable: { startHour: 8, endHour: 17, intervalMin: 20, runSeconds: 120, dwellSeconds: 120 },
    directionNames: { inbound: '山門方面', outbound: '多宝塔方面', inboundFull: '下り 山門方面', outboundFull: '上り 多宝塔方面', inboundShort: '上り（山門方面）', outboundShort: '下り（多宝塔方面）' },
    osmBbox: [35.11, 135.76, 35.13, 135.78], osmHints: ['鞍馬山鋼索', '鞍馬'],
    stations: mkStations('KRC', ['山門', '多宝塔'], {
      '山門': { lat: 35.1157, lng: 135.7717, isMajor: true, transfers: ['叡山電鉄鞍馬線'] },
      '多宝塔': { lat: 35.1173, lng: 135.7706, isMajor: true },
    }),
  },
  {
    lineId: 'amanohashidate_cable', name: '天橋立ケーブルカー', shortName: '天橋立ケーブル', operator: '丹後海陸交通', area: 'kansai',
    lineColor: '#0073bc', accentColor: '#f39800', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 9, endHour: 17, intervalMin: 15, runSeconds: 240, dwellSeconds: 120 },
    directionNames: { inbound: '府中方面', outbound: '傘松方面', inboundFull: '下り 府中方面', outboundFull: '上り 傘松方面', inboundShort: '上り（府中方面）', outboundShort: '下り（傘松方面）' },
    osmBbox: [35.57, 135.18, 35.59, 135.20], osmHints: ['天橋立', '傘松', '丹後海陸'],
    stations: mkStations('AMC', ['府中', '傘松'], {
      '府中': { lat: 35.5795, lng: 135.1904, isMajor: true },
      '傘松': { lat: 35.5831, lng: 135.1909, isMajor: true },
    }),
  },
  {
    lineId: 'rokko_cable', name: '六甲ケーブル', shortName: '六甲ケーブル', operator: '神戸六甲鉄道', area: 'kansai',
    lineColor: '#2e7d32', accentColor: '#d32f2f', defaultCars: 1, avgSpeedKmh: 12,
    skipYahoo: true, staticTimetable: { startHour: 7, endHour: 21, intervalMin: 20, runSeconds: 600, dwellSeconds: 120 },
    directionNames: { inbound: '六甲ケーブル下方面', outbound: '六甲山上方面', inboundFull: '下り 六甲ケーブル下方面', outboundFull: '上り 六甲山上方面', inboundShort: '上り（六甲ケーブル下方面）', outboundShort: '下り（六甲山上方面）' },
    osmBbox: [34.73, 135.22, 34.77, 135.26], osmHints: ['六甲ケーブル', '神戸六甲'],
    stations: mkStations('RKC', ['六甲ケーブル下', '六甲山上'], {
      '六甲ケーブル下': { lat: 34.7366, lng: 135.2348, isMajor: true },
      '六甲山上': { lat: 34.7524, lng: 135.2342, isMajor: true },
    }),
  },
  {
    lineId: 'maya_cable', name: '摩耶ケーブル', shortName: '摩耶ケーブル', operator: 'こうべ未来都市機構', area: 'kansai',
    lineColor: '#e65100', accentColor: '#0073bc', defaultCars: 1, avgSpeedKmh: 10,
    skipYahoo: true, staticTimetable: { startHour: 10, endHour: 17, intervalMin: 20, runSeconds: 300, dwellSeconds: 120 },
    directionNames: { inbound: '摩耶ケーブル方面', outbound: '虹の駅方面', inboundFull: '下り 摩耶ケーブル方面', outboundFull: '上り 虹の駅方面', inboundShort: '上り（摩耶ケーブル方面）', outboundShort: '下り（虹の駅方面）' },
    osmBbox: [34.71, 135.20, 34.74, 135.22], osmHints: ['摩耶ケーブル', 'こうべ未来'],
    stations: mkStations('MYC', ['摩耶ケーブル', '虹の駅'], {
      '摩耶ケーブル': { lat: 34.7186, lng: 135.2111, isMajor: true },
      '虹の駅': { lat: 34.7259, lng: 135.2089, isMajor: true },
    }),
  },
];

module.exports = { WAVE7_CABLE_SPECS };
