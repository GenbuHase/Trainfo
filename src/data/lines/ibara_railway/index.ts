import type { LineDefinition } from '../../../types';
import { IBARA_RAILWAY_STATIONS } from './stations';
import { IBARA_RAILWAY_TRAIN_TYPES } from './trainTypes';

export const ibaraRailwayLine: LineDefinition = {
  id: 'ibara_railway',
  name: '井原鉄道井原線',
  shortName: '井原線',
  operator: '井原鉄道',
  area: 'chugoku',
  lineColor: '#0073bc',
  accentColor: '#e60012',
  defaultCars: 1,
  defaultBounds: [[34.5262,133.3499],[34.6845,133.7667]],
  directionNames: {
  "inbound": "総社方面",
  "outbound": "井原・神辺方面",
  "inboundFull": "清音・総社方面",
  "outboundFull": "矢掛・井原・神辺方面",
  "inboundShort": "上り（総社方面）",
  "outboundShort": "下り（神辺方面）"
},
  stations: IBARA_RAILWAY_STATIONS,
  trackSegments: [],
  trainTypes: IBARA_RAILWAY_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
