import type { LineDefinition } from '../../../types';
import { KINTETSU_YOSHINO_STATIONS } from './stations';
import { KINTETSU_YOSHINO_TRAIN_TYPES } from './trainTypes';

export const kintetsuYoshinoLine: LineDefinition = {
  id: 'kintetsu_yoshino',
  name: '近鉄吉野線',
  shortName: '吉野線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#16a34a',
  accentColor: '#16a34a',
  defaultCars: 4,
  defaultBounds: [[34.367,135.7331],[34.4933,135.8635]],
  directionNames: {
  "inbound": "橿原神宮前・大阪阿部野橋方面",
  "outbound": "吉野方面",
  "inboundFull": "橿原神宮前・大阪阿部野橋方面",
  "outboundFull": "吉野口・下市口・吉野方面",
  "inboundShort": "上り（橿原神宮前方面）",
  "outboundShort": "下り（吉野方面）"
},
  stations: KINTETSU_YOSHINO_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_YOSHINO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
