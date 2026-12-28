import type { LineDefinition } from '../../../types';
import { JR_SANIN_MASUDA_SHIMONOSEKI_STATIONS } from './stations';
import { JR_SANIN_MASUDA_SHIMONOSEKI_TRAIN_TYPES } from './trainTypes';

export const jrSaninMasudaShimonosekiLine: LineDefinition = {
  id: 'jr_sanin_masuda_shimonoseki',
  name: 'JR山陰本線（益田～下関）',
  shortName: '山陰本線（益田～下関）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 2,
  defaultBounds: [[33.8911,130.8251],[34.7365,131.9144]],
  directionNames: {
  "inbound": "益田方面",
  "outbound": "長門市・下関方面",
  "inboundFull": "東萩・益田方面",
  "outboundFull": "長門市・小串・下関方面",
  "inboundShort": "上り（益田方面）",
  "outboundShort": "下り（下関方面）"
},
  stations: JR_SANIN_MASUDA_SHIMONOSEKI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANIN_MASUDA_SHIMONOSEKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
