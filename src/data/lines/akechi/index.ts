import type { LineDefinition } from '../../../types';
import { AKECHI_STATIONS } from './stations';
import { AKECHI_TRAIN_TYPES } from './trainTypes';

export const akechiLine: LineDefinition = {
  id: 'akechi',
  name: '明知鉄道明知線',
  shortName: '明知線',
  operator: '明知鉄道',
  area: 'tokai',
  lineColor: '#2e7d32',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[35.2946,137.3775],[35.4672,137.4712]],
  directionNames: {
  "inbound": "恵那方面",
  "outbound": "明智方面",
  "inboundFull": "上り 恵那方面",
  "outboundFull": "下り 岩村・明智方面",
  "inboundShort": "上り（恵那方面）",
  "outboundShort": "下り（明智方面）"
},
  stations: AKECHI_STATIONS,
  trackSegments: [],
  trainTypes: AKECHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
