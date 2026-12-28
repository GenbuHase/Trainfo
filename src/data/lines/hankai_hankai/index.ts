import type { LineDefinition } from '../../../types';
import { HANKAI_HANKAI_STATIONS } from './stations';
import { HANKAI_HANKAI_TRAIN_TYPES } from './trainTypes';

export const hankaiHankaiLine: LineDefinition = {
  id: 'hankai_hankai',
  name: '阪堺電気軌道阪堺線',
  shortName: '阪堺線',
  operator: '阪堺電気軌道',
  area: 'kansai',
  lineColor: '#2e7d32',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[34.5319,135.4335],[34.6634,135.5148]],
  directionNames: {
  "inbound": "恵美須町方面",
  "outbound": "浜寺駅前方面",
  "inboundFull": "恵美須町・天王寺駅前方面",
  "outboundFull": "我孫子道・浜寺駅前方面",
  "inboundShort": "上り（恵美須町方面）",
  "outboundShort": "下り（浜寺駅前方面）"
},
  stations: HANKAI_HANKAI_STATIONS,
  trackSegments: [],
  trainTypes: HANKAI_HANKAI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
