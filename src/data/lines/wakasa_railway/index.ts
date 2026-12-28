import type { LineDefinition } from '../../../types';
import { WAKASA_RAILWAY_STATIONS } from './stations';
import { WAKASA_RAILWAY_TRAIN_TYPES } from './trainTypes';

export const wakasaRailwayLine: LineDefinition = {
  id: 'wakasa_railway',
  name: '若桜鉄道若桜線',
  shortName: '若桜線',
  operator: '若桜鉄道',
  area: 'chugoku',
  lineColor: '#d32f2f',
  accentColor: '#2e7d32',
  defaultCars: 1,
  defaultBounds: [[35.3352,134.2341],[35.4232,134.4106]],
  directionNames: {
  "inbound": "郡家・鳥取方面",
  "outbound": "若桜方面",
  "inboundFull": "郡家・鳥取方面",
  "outboundFull": "八東・若桜方面",
  "inboundShort": "上り（郡家方面）",
  "outboundShort": "下り（若桜方面）"
},
  stations: WAKASA_RAILWAY_STATIONS,
  trackSegments: [],
  trainTypes: WAKASA_RAILWAY_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
