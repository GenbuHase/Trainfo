import type { LineDefinition } from '../../../types';
import { HANSHIN_KOBE_KOSOKU_STATIONS } from './stations';
import { HANSHIN_KOBE_KOSOKU_TRAIN_TYPES } from './trainTypes';

export const hanshinKobeKosokuLine: LineDefinition = {
  id: 'hanshin_kobe_kosoku',
  name: '阪神神戸高速線',
  shortName: '阪神神戸高速線',
  operator: '阪神電気鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 6,
  defaultBounds: [[34.6531,135.1353],[34.6995,135.1973]],
  directionNames: {
  "inbound": "元町・神戸三宮・大阪梅田方面",
  "outbound": "高速神戸・西代・山陽姫路方面",
  "inboundFull": "元町・神戸三宮・大阪梅田方面",
  "outboundFull": "高速神戸・新開地・西代・山陽姫路方面",
  "inboundShort": "上り（元町方面）",
  "outboundShort": "下り（西代方面）"
},
  stations: HANSHIN_KOBE_KOSOKU_STATIONS,
  trackSegments: [],
  trainTypes: HANSHIN_KOBE_KOSOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
