import type { LineDefinition } from '../../../types';
import { KEIHAN_UJI_STATIONS } from './stations';
import { KEIHAN_UJI_TRAIN_TYPES } from './trainTypes';

export const keihanUjiLine: LineDefinition = {
  id: 'keihan_uji',
  name: '京阪宇治線',
  shortName: '宇治線',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 4,
  defaultBounds: [[34.8849,135.7502],[34.942,135.8164]],
  directionNames: {
  "inbound": "中書島方面",
  "outbound": "宇治方面",
  "inboundFull": "中書島方面",
  "outboundFull": "六地蔵・宇治方面",
  "inboundShort": "上り（中書島方面）",
  "outboundShort": "下り（宇治方面）"
},
  stations: KEIHAN_UJI_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_UJI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
