import type { LineDefinition } from '../../../types';
import { MEITETSU_MIKAWA_YAMA_STATIONS } from './stations';
import { MEITETSU_MIKAWA_YAMA_TRAIN_TYPES } from './trainTypes';

export const meitetsuMikawaYamaLine: LineDefinition = {
  id: 'meitetsu_mikawa_yama',
  name: '名鉄三河線（山線）',
  shortName: '三河線（山線）',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#6f42c1',
  accentColor: '#009cd2',
  defaultCars: 4,
  defaultBounds: [[34.9956,137.0283],[35.1322,137.1962]],
  directionNames: {
  "inbound": "知立方面",
  "outbound": "豊田市・猿投方面",
  "inboundFull": "知立方面",
  "outboundFull": "豊田市・梅坪・猿投方面",
  "inboundShort": "上り（知立方面）",
  "outboundShort": "下り（猿投方面）"
},
  stations: MEITETSU_MIKAWA_YAMA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_MIKAWA_YAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
