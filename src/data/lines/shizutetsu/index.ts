import type { LineDefinition } from '../../../types';
import { SHIZUTETSU_STATIONS } from './stations';
import { SHIZUTETSU_TRAIN_TYPES } from './trainTypes';

export const shizutetsuLine: LineDefinition = {
  id: 'shizutetsu',
  name: '静岡鉄道静岡清水線',
  shortName: '静岡清水線',
  operator: '静岡鉄道',
  area: 'tokai',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 2,
  defaultBounds: [[34.9659,138.3778],[35.0271,138.4977]],
  directionNames: {
  "inbound": "新静岡方面",
  "outbound": "新清水方面",
  "inboundFull": "上り 新静岡方面",
  "outboundFull": "下り 新清水方面",
  "inboundShort": "上り（新静岡方面）",
  "outboundShort": "下り（新清水方面）"
},
  stations: SHIZUTETSU_STATIONS,
  trackSegments: [],
  trainTypes: SHIZUTETSU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
