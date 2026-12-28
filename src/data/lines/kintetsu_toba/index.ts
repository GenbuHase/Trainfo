import type { LineDefinition } from '../../../types';
import { KINTETSU_TOBA_STATIONS } from './stations';
import { KINTETSU_TOBA_TRAIN_TYPES } from './trainTypes';

export const kintetsuTobaLine: LineDefinition = {
  id: 'kintetsu_toba',
  name: '近鉄鳥羽線',
  shortName: '鳥羽線',
  operator: '近畿日本鉄道',
  area: 'tokai',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 6,
  defaultBounds: [[34.4665,136.7036],[34.4982,136.8529]],
  directionNames: {
  "inbound": "宇治山田・松阪方面",
  "outbound": "鳥羽・賢島方面",
  "inboundFull": "宇治山田・伊勢中川・名古屋・大阪方面",
  "outboundFull": "鳥羽・賢島方面",
  "inboundShort": "上り（宇治山田方面）",
  "outboundShort": "下り（鳥羽方面）"
},
  stations: KINTETSU_TOBA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_TOBA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
