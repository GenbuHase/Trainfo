import type { LineDefinition } from '../../../types';
import { JR_MINE_STATIONS } from './stations';
import { JR_MINE_TRAIN_TYPES } from './trainTypes';

export const jrMineLine: LineDefinition = {
  id: 'jr_mine',
  name: 'JR美祢線',
  shortName: '美祢線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[34.0286,131.1447],[34.4,131.2187]],
  directionNames: {
  "inbound": "厚狭方面",
  "outbound": "長門市方面",
  "inboundFull": "厚狭方面（代行バス）",
  "outboundFull": "美祢・長門市方面（代行バス）",
  "inboundShort": "上り（厚狭方面）",
  "outboundShort": "下り（長門市方面）"
},
  stations: JR_MINE_STATIONS,
  trackSegments: [],
  trainTypes: JR_MINE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
