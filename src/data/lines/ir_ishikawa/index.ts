import type { LineDefinition } from '../../../types';
import { IR_ISHIKAWA_STATIONS } from './stations';
import { IR_ISHIKAWA_TRAIN_TYPES } from './trainTypes';

export const irIshikawaLine: LineDefinition = {
  id: 'ir_ishikawa',
  name: 'IRいしかわ鉄道線',
  shortName: 'IRいしかわ鉄道',
  operator: 'IRいしかわ鉄道',
  area: 'hokuriku',
  lineColor: '#00a0e9',
  accentColor: '#0072bc',
  defaultCars: 2,
  defaultBounds: [[36.2714,136.2788],[36.6925,136.7943]],
  directionNames: {
  "inbound": "大聖寺・福井方面",
  "outbound": "金沢・倶利伽羅・富山方面",
  "inboundFull": "上り 小松・大聖寺・福井方面",
  "outboundFull": "下り 金沢・津幡・倶利伽羅・富山方面",
  "inboundShort": "上り（大聖寺方面）",
  "outboundShort": "下り（倶利伽羅方面）"
},
  stations: IR_ISHIKAWA_STATIONS,
  trackSegments: [],
  trainTypes: IR_ISHIKAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
