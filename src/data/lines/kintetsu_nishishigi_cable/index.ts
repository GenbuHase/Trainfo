import type { LineDefinition } from '../../../types';
import { KINTETSU_NISHISHIGI_CABLE_STATIONS } from './stations';
import { KINTETSU_NISHISHIGI_CABLE_TRAIN_TYPES } from './trainTypes';

export const kintetsuNishishigiCableLine: LineDefinition = {
  id: 'kintetsu_nishishigi_cable',
  name: '近鉄西信貴ケーブル',
  shortName: '西信貴ケーブル',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 1,
  defaultBounds: [[34.6039,135.6321],[34.63,135.6637]],
  directionNames: {
  "inbound": "信貴山口方面",
  "outbound": "高安山方面",
  "inboundFull": "信貴山口方面",
  "outboundFull": "高安山方面",
  "inboundShort": "上り（信貴山口方面）",
  "outboundShort": "下り（高安山方面）"
},
  stations: KINTETSU_NISHISHIGI_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_NISHISHIGI_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
