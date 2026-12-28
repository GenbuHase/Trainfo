import type { LineDefinition } from '../../../types';
import { SANYO_MAIN_STATIONS } from './stations';
import { SANYO_MAIN_TRAIN_TYPES } from './trainTypes';

export const sanyoMainLine: LineDefinition = {
  id: 'sanyo_main',
  name: '山陽電鉄本線',
  shortName: '山陽本線',
  operator: '山陽電気鉄道',
  area: 'kansai',
  lineColor: '#e60012',
  accentColor: '#f39800',
  defaultCars: 4,
  defaultBounds: [[34.6133,134.6378],[34.8448,135.1816]],
  directionNames: {
  "inbound": "西代・神戸三宮・大阪梅田方面",
  "outbound": "山陽明石・山陽姫路方面",
  "inboundFull": "西代・高速神戸・神戸三宮・阪神大阪梅田方面",
  "outboundFull": "山陽明石・飾磨・山陽姫路方面",
  "inboundShort": "上り（西代方面）",
  "outboundShort": "下り（山陽姫路方面）"
},
  stations: SANYO_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: SANYO_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
