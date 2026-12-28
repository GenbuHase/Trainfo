import type { LineDefinition } from '../../../types';
import { JUKKOKU_CABLE_STATIONS } from './stations';
import { JUKKOKU_CABLE_TRAIN_TYPES } from './trainTypes';

export const jukkokuCableLine: LineDefinition = {
  id: 'jukkoku_cable',
  name: '十国峠ケーブルカー',
  shortName: '十国峠ケーブル',
  operator: '十国峠',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#d32f2f',
  defaultCars: 1,
  defaultBounds: [[35.1177,139.0276],[35.1377,139.0509]],
  directionNames: {
  "inbound": "十国登り口方面",
  "outbound": "十国峠方面",
  "inboundFull": "下り 十国登り口方面",
  "outboundFull": "上り 十国峠山頂方面",
  "inboundShort": "上り（十国登り口方面）",
  "outboundShort": "下り（十国峠方面）"
},
  stations: JUKKOKU_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: JUKKOKU_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
