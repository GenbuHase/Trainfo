import type { LineDefinition } from '../../../types';
import { KINTETSU_IKOMA_STATIONS } from './stations';
import { KINTETSU_IKOMA_TRAIN_TYPES } from './trainTypes';

export const kintetsuIkomaLine: LineDefinition = {
  id: 'kintetsu_ikoma',
  name: '近鉄生駒線',
  shortName: '生駒線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#c8102e',
  accentColor: '#c8102e',
  defaultCars: 4,
  defaultBounds: [[34.5877,135.6852],[34.7032,135.719]],
  directionNames: {
  "inbound": "生駒方面",
  "outbound": "王寺方面",
  "inboundFull": "生駒方面",
  "outboundFull": "東山・王寺方面",
  "inboundShort": "上り（生駒方面）",
  "outboundShort": "下り（王寺方面）"
},
  stations: KINTETSU_IKOMA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_IKOMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
