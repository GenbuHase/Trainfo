import type { LineDefinition } from '../../../types';
import { MEITETSU_AIRPORT_STATIONS } from './stations';
import { MEITETSU_AIRPORT_TRAIN_TYPES } from './trainTypes';

export const meitetsuAirportLine: LineDefinition = {
  id: 'meitetsu_airport',
  name: '名鉄空港線',
  shortName: '空港線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#005bac',
  accentColor: '#00a0e9',
  defaultCars: 6,
  defaultBounds: [[34.8499,136.8062],[34.9006,136.8454]],
  directionNames: {
  "inbound": "常滑・名鉄名古屋方面",
  "outbound": "中部国際空港方面",
  "inboundFull": "常滑・神宮前・名鉄名古屋方面",
  "outboundFull": "中部国際空港方面",
  "inboundShort": "上り（常滑方面）",
  "outboundShort": "下り（中部国際空港方面）"
},
  stations: MEITETSU_AIRPORT_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_AIRPORT_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
