import type { LineDefinition } from '../../../types';
import { HANKAI_UEMACHI_STATIONS } from './stations';
import { HANKAI_UEMACHI_TRAIN_TYPES } from './trainTypes';

export const hankaiUemachiLine: LineDefinition = {
  id: 'hankai_uemachi',
  name: '阪堺電気軌道上町線',
  shortName: '上町線',
  operator: '阪堺電気軌道',
  area: 'kansai',
  lineColor: '#2e7d32',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[34.6043,135.4821],[34.6559,135.5228]],
  directionNames: {
  "inbound": "天王寺駅前方面",
  "outbound": "住吉・浜寺駅前方面",
  "inboundFull": "天王寺駅前方面",
  "outboundFull": "住吉・我孫子道・浜寺駅前方面",
  "inboundShort": "上り（天王寺駅前方面）",
  "outboundShort": "下り（住吉方面）"
},
  stations: HANKAI_UEMACHI_STATIONS,
  trackSegments: [],
  trainTypes: HANKAI_UEMACHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
