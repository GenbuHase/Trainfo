import type { LineDefinition } from '../../../types';
import { KINTETSU_SHIMA_STATIONS } from './stations';
import { KINTETSU_SHIMA_TRAIN_TYPES } from './trainTypes';

export const kintetsuShimaLine: LineDefinition = {
  id: 'kintetsu_shima',
  name: '近鉄志摩線',
  shortName: '志摩線',
  operator: '近畿日本鉄道',
  area: 'tokai',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 2,
  defaultBounds: [[34.2944,136.7955],[34.5011,136.8565]],
  directionNames: {
  "inbound": "鳥羽方面",
  "outbound": "鵜方・賢島方面",
  "inboundFull": "鳥羽・宇治山田・名古屋・大阪方面",
  "outboundFull": "志摩磯部・鵜方・賢島方面",
  "inboundShort": "上り（鳥羽方面）",
  "outboundShort": "下り（賢島方面）"
},
  stations: KINTETSU_SHIMA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_SHIMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
