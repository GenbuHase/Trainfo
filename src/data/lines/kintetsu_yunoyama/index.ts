import type { LineDefinition } from '../../../types';
import { KINTETSU_YUNOYAMA_STATIONS } from './stations';
import { KINTETSU_YUNOYAMA_TRAIN_TYPES } from './trainTypes';

export const kintetsuYunoyamaLine: LineDefinition = {
  id: 'kintetsu_yunoyama',
  name: '近鉄湯の山線',
  shortName: '湯の山線',
  operator: '近畿日本鉄道',
  area: 'tokai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 3,
  defaultBounds: [[34.9571,136.4625],[35.0226,136.6302]],
  directionNames: {
  "inbound": "近鉄四日市方面",
  "outbound": "湯の山温泉方面",
  "inboundFull": "近鉄四日市方面",
  "outboundFull": "湯の山温泉方面",
  "inboundShort": "上り（近鉄四日市方面）",
  "outboundShort": "下り（湯の山温泉方面）"
},
  stations: KINTETSU_YUNOYAMA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_YUNOYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
