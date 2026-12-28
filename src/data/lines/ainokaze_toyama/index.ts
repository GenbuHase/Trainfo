import type { LineDefinition } from '../../../types';
import { AINOKAZE_TOYAMA_STATIONS } from './stations';
import { AINOKAZE_TOYAMA_TRAIN_TYPES } from './trainTypes';

export const ainokazeToyamaLine: LineDefinition = {
  id: 'ainokaze_toyama',
  name: 'あいの風とやま鉄道線',
  shortName: 'あいの風とやま鉄道',
  operator: 'あいの風とやま鉄道',
  area: 'hokuriku',
  lineColor: '#00a0e9',
  accentColor: '#009944',
  defaultCars: 3,
  defaultBounds: [[36.6478,136.7229],[37.0051,137.7189]],
  directionNames: {
  "inbound": "倶利伽羅・金沢方面",
  "outbound": "富山・泊・市振方面",
  "inboundFull": "上り 高岡・倶利伽羅・金沢方面",
  "outboundFull": "下り 富山・魚津・泊・市振方面",
  "inboundShort": "上り（倶利伽羅方面）",
  "outboundShort": "下り（市振方面）"
},
  stations: AINOKAZE_TOYAMA_STATIONS,
  trackSegments: [],
  trainTypes: AINOKAZE_TOYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
