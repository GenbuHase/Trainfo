import type { LineDefinition } from '../../../types';
import { ROKKO_CABLE_STATIONS } from './stations';
import { ROKKO_CABLE_TRAIN_TYPES } from './trainTypes';

export const rokkoCableLine: LineDefinition = {
  id: 'rokko_cable',
  name: '六甲ケーブル',
  shortName: '六甲ケーブル',
  operator: '神戸六甲鉄道',
  area: 'kansai',
  lineColor: '#2e7d32',
  accentColor: '#d32f2f',
  defaultCars: 1,
  defaultBounds: [[34.7273,135.2235],[34.7619,135.2469]],
  directionNames: {
  "inbound": "六甲ケーブル下方面",
  "outbound": "六甲山上方面",
  "inboundFull": "下り 六甲ケーブル下方面",
  "outboundFull": "上り 六甲山上方面",
  "inboundShort": "上り（六甲ケーブル下方面）",
  "outboundShort": "下り（六甲山上方面）"
},
  stations: ROKKO_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: ROKKO_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
