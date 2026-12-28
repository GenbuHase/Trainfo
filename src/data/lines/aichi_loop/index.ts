import type { LineDefinition } from '../../../types';
import { AICHI_LOOP_STATIONS } from './stations';
import { AICHI_LOOP_TRAIN_TYPES } from './trainTypes';

export const aichiLoopLine: LineDefinition = {
  id: 'aichi_loop',
  name: '愛知環状鉄道線',
  shortName: '愛知環状鉄道',
  operator: '愛知環状鉄道',
  area: 'tokai',
  lineColor: '#00a040',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[34.8985,137.0335],[35.2915,137.1727]],
  directionNames: {
  "inbound": "岡崎方面",
  "outbound": "高蔵寺方面",
  "inboundFull": "上り 豊田・岡崎方面",
  "outboundFull": "下り 瀬戸・高蔵寺方面",
  "inboundShort": "上り（岡崎方面）",
  "outboundShort": "下り（高蔵寺方面）"
},
  stations: AICHI_LOOP_STATIONS,
  trackSegments: [],
  trainTypes: AICHI_LOOP_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
