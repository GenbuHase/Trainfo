import type { LineDefinition } from '../../../types';
import { JR_SANIN_SENZAKI_STATIONS } from './stations';
import { JR_SANIN_SENZAKI_TRAIN_TYPES } from './trainTypes';

export const jrSaninSenzakiLine: LineDefinition = {
  id: 'jr_sanin_senzaki',
  name: 'JR山陰本線（仙崎支線）',
  shortName: '仙崎支線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[34.3653,131.1753],[34.3979,131.209]],
  directionNames: {
  "inbound": "長門市方面",
  "outbound": "仙崎方面",
  "inboundFull": "長門市・厚狭方面",
  "outboundFull": "仙崎方面",
  "inboundShort": "上り（長門市方面）",
  "outboundShort": "下り（仙崎方面）"
},
  stations: JR_SANIN_SENZAKI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANIN_SENZAKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
