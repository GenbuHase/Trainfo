import type { LineDefinition } from '../../../types';
import { MEITETSU_HASHIMA_STATIONS } from './stations';
import { MEITETSU_HASHIMA_TRAIN_TYPES } from './trainTypes';

export const meitetsuHashimaLine: LineDefinition = {
  id: 'meitetsu_hashima',
  name: '名鉄羽島線',
  shortName: '羽島線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#d32f2f',
  accentColor: '#d32f2f',
  defaultCars: 2,
  defaultBounds: [[35.3053,136.6768],[35.3258,136.7097]],
  directionNames: {
  "inbound": "江吉良・笠松・名鉄岐阜方面",
  "outbound": "新羽島方面",
  "inboundFull": "江吉良・笠松・名鉄岐阜方面",
  "outboundFull": "新羽島方面",
  "inboundShort": "上り（江吉良方面）",
  "outboundShort": "下り（新羽島方面）"
},
  stations: MEITETSU_HASHIMA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_HASHIMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
