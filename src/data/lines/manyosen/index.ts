import type { LineDefinition } from '../../../types';
import { MANYOSEN_STATIONS } from './stations';
import { MANYOSEN_TRAIN_TYPES } from './trainTypes';

export const manyosenLine: LineDefinition = {
  id: 'manyosen',
  name: '万葉線',
  shortName: '万葉線',
  operator: '万葉線',
  area: 'hokuriku',
  lineColor: '#e60012',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[36.7315,137.003],[36.799,137.1217]],
  directionNames: {
  "inbound": "高岡駅方面",
  "outbound": "越ノ潟方面",
  "inboundFull": "上り 高岡駅方面",
  "outboundFull": "下り 六渡寺・越ノ潟方面",
  "inboundShort": "上り（高岡駅方面）",
  "outboundShort": "下り（越ノ潟方面）"
},
  stations: MANYOSEN_STATIONS,
  trackSegments: [],
  trainTypes: MANYOSEN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
