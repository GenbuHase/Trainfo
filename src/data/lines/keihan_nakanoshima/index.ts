import type { LineDefinition } from '../../../types';
import { KEIHAN_NAKANOSHIMA_STATIONS } from './stations';
import { KEIHAN_NAKANOSHIMA_TRAIN_TYPES } from './trainTypes';

export const keihanNakanoshimaLine: LineDefinition = {
  id: 'keihan_nakanoshima',
  name: '京阪中之島線',
  shortName: '中之島線',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 7,
  defaultBounds: [[34.6803,135.4768],[34.7043,135.5264]],
  directionNames: {
  "inbound": "中之島方面",
  "outbound": "天満橋・枚方市・出町柳方面",
  "inboundFull": "中之島方面",
  "outboundFull": "天満橋・京橋・萱島・枚方市・出町柳方面",
  "inboundShort": "上り（中之島方面）",
  "outboundShort": "下り（天満橋方面）"
},
  stations: KEIHAN_NAKANOSHIMA_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_NAKANOSHIMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
