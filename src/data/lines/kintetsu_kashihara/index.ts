import type { LineDefinition } from '../../../types';
import { KINTETSU_KASHIHARA_STATIONS } from './stations';
import { KINTETSU_KASHIHARA_TRAIN_TYPES } from './trainTypes';

export const kintetsuKashiharaLine: LineDefinition = {
  id: 'kintetsu_kashihara',
  name: '近鉄橿原線',
  shortName: '橿原線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 4,
  defaultBounds: [[34.4668,135.7707],[34.7106,135.8047]],
  directionNames: {
  "inbound": "大和西大寺・京都方面",
  "outbound": "大和八木・橿原神宮前方面",
  "inboundFull": "大和西大寺・京都方面",
  "outboundFull": "平端・大和八木・橿原神宮前方面",
  "inboundShort": "上り（大和西大寺方面）",
  "outboundShort": "下り（橿原神宮前方面）"
},
  stations: KINTETSU_KASHIHARA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_KASHIHARA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
