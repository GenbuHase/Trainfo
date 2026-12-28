import type { LineDefinition } from '../../../types';
import { KINTETSU_GOSE_STATIONS } from './stations';
import { KINTETSU_GOSE_TRAIN_TYPES } from './trainTypes';

export const kintetsuGoseLine: LineDefinition = {
  id: 'kintetsu_gose',
  name: '近鉄御所線',
  shortName: '御所線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#16a34a',
  accentColor: '#16a34a',
  defaultCars: 2,
  defaultBounds: [[34.4546,135.711],[34.5186,135.7425]],
  directionNames: {
  "inbound": "尺土方面",
  "outbound": "近鉄御所方面",
  "inboundFull": "尺土・大阪阿部野橋方面",
  "outboundFull": "近鉄御所方面",
  "inboundShort": "上り（尺土方面）",
  "outboundShort": "下り（近鉄御所方面）"
},
  stations: KINTETSU_GOSE_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_GOSE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
