import type { LineDefinition } from '../../../types';
import { KEIHAN_OTO_STATIONS } from './stations';
import { KEIHAN_OTO_TRAIN_TYPES } from './trainTypes';

export const keihanOtoLine: LineDefinition = {
  id: 'keihan_oto',
  name: '京阪鴨東線',
  shortName: '鴨東線',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 7,
  defaultBounds: [[34.999,135.7622],[35.0403,135.7827]],
  directionNames: {
  "inbound": "三条・淀屋橋方面",
  "outbound": "出町柳方面",
  "inboundFull": "三条・枚方市・淀屋橋・中之島方面",
  "outboundFull": "出町柳方面",
  "inboundShort": "上り（三条方面）",
  "outboundShort": "下り（出町柳方面）"
},
  stations: KEIHAN_OTO_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_OTO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
