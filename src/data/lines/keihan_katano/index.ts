import type { LineDefinition } from '../../../types';
import { KEIHAN_KATANO_STATIONS } from './stations';
import { KEIHAN_KATANO_TRAIN_TYPES } from './trainTypes';

export const keihanKatanoLine: LineDefinition = {
  id: 'keihan_katano',
  name: '京阪交野線',
  shortName: '交野線',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 4,
  defaultBounds: [[34.7577,135.6388],[34.8261,135.6966]],
  directionNames: {
  "inbound": "枚方市方面",
  "outbound": "私市方面",
  "inboundFull": "枚方市方面",
  "outboundFull": "交野市・私市方面",
  "inboundShort": "上り（枚方市方面）",
  "outboundShort": "下り（私市方面）"
},
  stations: KEIHAN_KATANO_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_KATANO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
