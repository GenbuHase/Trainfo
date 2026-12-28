import type { LineDefinition } from '../../../types';
import { MEITETSU_TOYOKAWA_STATIONS } from './stations';
import { MEITETSU_TOYOKAWA_TRAIN_TYPES } from './trainTypes';

export const meitetsuToyokawaLine: LineDefinition = {
  id: 'meitetsu_toyokawa',
  name: '名鉄豊川線',
  shortName: '豊川線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#d32f2f',
  accentColor: '#d32f2f',
  defaultCars: 4,
  defaultBounds: [[34.8086,137.3181],[34.8476,137.4063]],
  directionNames: {
  "inbound": "国府・名鉄名古屋方面",
  "outbound": "豊川稲荷方面",
  "inboundFull": "国府・東岡崎・名鉄名古屋方面",
  "outboundFull": "豊川稲荷方面",
  "inboundShort": "上り（国府方面）",
  "outboundShort": "下り（豊川稲荷方面）"
},
  stations: MEITETSU_TOYOKAWA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_TOYOKAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
