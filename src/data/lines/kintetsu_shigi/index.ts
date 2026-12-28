import type { LineDefinition } from '../../../types';
import { KINTETSU_SHIGI_STATIONS } from './stations';
import { KINTETSU_SHIGI_TRAIN_TYPES } from './trainTypes';

export const kintetsuShigiLine: LineDefinition = {
  id: 'kintetsu_shigi',
  name: '近鉄信貴線',
  shortName: '信貴線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 2,
  defaultBounds: [[34.61,135.6093],[34.638,135.6521]],
  directionNames: {
  "inbound": "河内山本方面",
  "outbound": "信貴山口方面",
  "inboundFull": "河内山本方面",
  "outboundFull": "信貴山口方面",
  "inboundShort": "上り（河内山本方面）",
  "outboundShort": "下り（信貴山口方面）"
},
  stations: KINTETSU_SHIGI_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_SHIGI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
