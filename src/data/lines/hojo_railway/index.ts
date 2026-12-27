import type { LineDefinition } from '../../../types';
import { HOJO_RAILWAY_STATIONS } from './stations';
import { HOJO_RAILWAY_TRAIN_TYPES } from './trainTypes';

export const hojoRailwayLine: LineDefinition = {
  id: 'hojo_railway',
  name: '北条鉄道北条線',
  shortName: '北条線',
  operator: '北条鉄道',
  area: 'kansai',
  lineColor: '#2e7d32',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[34.8475,134.8152],[34.9393,134.9194]],
  directionNames: {
  "inbound": "粟生方面",
  "outbound": "北条町方面",
  "inboundFull": "粟生方面",
  "outboundFull": "北条町方面",
  "inboundShort": "上り（粟生方面）",
  "outboundShort": "下り（北条町方面）"
},
  stations: HOJO_RAILWAY_STATIONS,
  trackSegments: [],
  trainTypes: HOJO_RAILWAY_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
