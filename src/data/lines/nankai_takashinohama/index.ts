import type { LineDefinition } from '../../../types';
import { NANKAI_TAKASHINOHAMA_STATIONS } from './stations';
import { NANKAI_TAKASHINOHAMA_TRAIN_TYPES } from './trainTypes';

export const nankaiTakashinohamaLine: LineDefinition = {
  id: 'nankai_takashinohama',
  name: '南海高師浜線',
  shortName: '高師浜線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#003f8e',
  accentColor: '#003f8e',
  defaultCars: 2,
  defaultBounds: [[34.5173,135.4217],[34.5439,135.4516]],
  directionNames: {
  "inbound": "羽衣方面",
  "outbound": "高師浜方面",
  "inboundFull": "羽衣方面",
  "outboundFull": "高師浜方面",
  "inboundShort": "上り（羽衣方面）",
  "outboundShort": "下り（高師浜方面）"
},
  stations: NANKAI_TAKASHINOHAMA_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_TAKASHINOHAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
