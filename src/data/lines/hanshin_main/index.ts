import type { LineDefinition } from '../../../types';
import { HANSHIN_MAIN_STATIONS } from './stations';
import { HANSHIN_MAIN_TRAIN_TYPES } from './trainTypes';

export const hanshinMainLine: LineDefinition = {
  id: 'hanshin_main',
  name: '阪神本線',
  shortName: '阪神本線',
  operator: '阪神電気鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 6,
  defaultBounds: [[34.6794,135.1625],[34.7456,135.5219]],
  directionNames: {
  "inbound": "大阪梅田方面",
  "outbound": "神戸三宮・元町方面",
  "inboundFull": "尼崎・大阪梅田方面",
  "outboundFull": "甲子園・神戸三宮・元町・山陽姫路方面",
  "inboundShort": "上り（大阪梅田方面）",
  "outboundShort": "下り（元町方面）"
},
  stations: HANSHIN_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: HANSHIN_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
