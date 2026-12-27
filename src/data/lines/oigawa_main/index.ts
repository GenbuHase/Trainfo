import type { LineDefinition } from '../../../types';
import { OIGAWA_MAIN_STATIONS } from './stations';
import { OIGAWA_MAIN_TRAIN_TYPES } from './trainTypes';

export const oigawaMainLine: LineDefinition = {
  id: 'oigawa_main',
  name: '大井川鐵道大井川本線',
  shortName: '大井川本線',
  operator: '大井川鐵道',
  area: 'tokai',
  lineColor: '#e65100',
  accentColor: '#005bac',
  defaultCars: 2,
  defaultBounds: [[34.7967,138.0678],[35.131,138.1477]],
  directionNames: {
  "inbound": "金谷方面",
  "outbound": "川根温泉笹間渡・千頭方面",
  "inboundFull": "上り 新金谷・金谷方面",
  "outboundFull": "下り 家山・川根温泉笹間渡・千頭方面",
  "inboundShort": "上り（金谷方面）",
  "outboundShort": "下り（千頭方面）"
},
  stations: OIGAWA_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: OIGAWA_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
