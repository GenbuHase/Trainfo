import type { LineDefinition } from '../../../types';
import { MEITETSU_TOKONAME_STATIONS } from './stations';
import { MEITETSU_TOKONAME_TRAIN_TYPES } from './trainTypes';

export const meitetsuTokonameLine: LineDefinition = {
  id: 'meitetsu_tokoname',
  name: '名鉄常滑線',
  shortName: '常滑線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 6,
  defaultBounds: [[34.8718,136.8156],[35.1444,136.9228]],
  directionNames: {
  "inbound": "神宮前・名鉄名古屋方面",
  "outbound": "太田川・常滑・中部国際空港方面",
  "inboundFull": "神宮前・名鉄名古屋・名鉄岐阜方面",
  "outboundFull": "太田川・常滑・中部国際空港方面",
  "inboundShort": "上り（神宮前方面）",
  "outboundShort": "下り（常滑方面）"
},
  stations: MEITETSU_TOKONAME_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_TOKONAME_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
