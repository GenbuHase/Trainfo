import type { LineDefinition } from '../../../types';
import { NANKAI_TANAGAWA_STATIONS } from './stations';
import { NANKAI_TANAGAWA_TRAIN_TYPES } from './trainTypes';

export const nankaiTanagawaLine: LineDefinition = {
  id: 'nankai_tanagawa',
  name: '南海多奈川線',
  shortName: '多奈川線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#003f8e',
  accentColor: '#003f8e',
  defaultCars: 2,
  defaultBounds: [[34.3067,135.1271],[34.3342,135.1712]],
  directionNames: {
  "inbound": "みさき公園方面",
  "outbound": "多奈川方面",
  "inboundFull": "みさき公園方面",
  "outboundFull": "多奈川方面",
  "inboundShort": "上り（みさき公園方面）",
  "outboundShort": "下り（多奈川方面）"
},
  stations: NANKAI_TANAGAWA_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_TANAGAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
