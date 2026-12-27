import type { LineDefinition } from '../../../types';
import { OIGAWA_IKAWA_STATIONS } from './stations';
import { OIGAWA_IKAWA_TRAIN_TYPES } from './trainTypes';

export const oigawaIkawaLine: LineDefinition = {
  id: 'oigawa_ikawa',
  name: '大井川鐵道井川線',
  shortName: '井川線',
  operator: '大井川鐵道',
  area: 'tokai',
  lineColor: '#d32f2f',
  accentColor: '#1e3a8a',
  defaultCars: 3,
  defaultBounds: [[35.0979,138.1239],[35.2225,138.2312]],
  directionNames: {
  "inbound": "千頭方面",
  "outbound": "井川方面",
  "inboundFull": "下り 千頭方面",
  "outboundFull": "上り 接岨峡温泉・井川方面",
  "inboundShort": "上り（千頭方面）",
  "outboundShort": "下り（井川方面）"
},
  stations: OIGAWA_IKAWA_STATIONS,
  trackSegments: [],
  trainTypes: OIGAWA_IKAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
