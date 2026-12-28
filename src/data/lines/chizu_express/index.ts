import type { LineDefinition } from '../../../types';
import { CHIZU_EXPRESS_STATIONS } from './stations';
import { CHIZU_EXPRESS_TRAIN_TYPES } from './trainTypes';

export const chizuExpressLine: LineDefinition = {
  id: 'chizu_express',
  name: '智頭急行智頭線',
  shortName: '智頭線',
  operator: '智頭急行',
  area: 'chugoku',
  lineColor: '#003f8e',
  accentColor: '#e60012',
  defaultCars: 2,
  defaultBounds: [[34.8342,134.2139],[35.2971,134.3836]],
  directionNames: {
  "inbound": "上郡・京都・岡山方面",
  "outbound": "智頭・鳥取方面",
  "inboundFull": "上郡・姫路・京都・岡山方面",
  "outboundFull": "佐用・大原・智頭・鳥取方面",
  "inboundShort": "上り（上郡方面）",
  "outboundShort": "下り（智頭方面）"
},
  stations: CHIZU_EXPRESS_STATIONS,
  trackSegments: [],
  trainTypes: CHIZU_EXPRESS_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
