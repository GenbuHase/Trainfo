import type { LineDefinition } from '../../../types';
import { SANYO_ABOSHI_STATIONS } from './stations';
import { SANYO_ABOSHI_TRAIN_TYPES } from './trainTypes';

export const sanyoAboshiLine: LineDefinition = {
  id: 'sanyo_aboshi',
  name: '山陽電鉄網干線',
  shortName: '網干線',
  operator: '山陽電気鉄道',
  area: 'kansai',
  lineColor: '#e60012',
  accentColor: '#e60012',
  defaultCars: 3,
  defaultBounds: [[34.7772,134.5783],[34.8131,134.6853]],
  directionNames: {
  "inbound": "飾磨方面",
  "outbound": "山陽網干方面",
  "inboundFull": "飾磨方面",
  "outboundFull": "山陽網干方面",
  "inboundShort": "上り（飾磨方面）",
  "outboundShort": "下り（山陽網干方面）"
},
  stations: SANYO_ABOSHI_STATIONS,
  trackSegments: [],
  trainTypes: SANYO_ABOSHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
