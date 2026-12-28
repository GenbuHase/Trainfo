import type { LineDefinition } from '../../../types';
import { OKADEN_SEIKIBASHI_STATIONS } from './stations';
import { OKADEN_SEIKIBASHI_TRAIN_TYPES } from './trainTypes';

export const okadenSeikibashiLine: LineDefinition = {
  id: 'okaden_seikibashi',
  name: '岡山電気軌道清輝橋線',
  shortName: '清輝橋線',
  operator: '岡山電気軌道',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#0073bc',
  defaultCars: 1,
  defaultBounds: [[34.6418,133.9158],[34.6756,133.9363]],
  directionNames: {
  "inbound": "柳川・岡山駅前方面",
  "outbound": "清輝橋方面",
  "inboundFull": "柳川・岡山駅前方面",
  "outboundFull": "郵便局前・清輝橋方面",
  "inboundShort": "上り（岡山駅前方面）",
  "outboundShort": "下り（清輝橋方面）"
},
  stations: OKADEN_SEIKIBASHI_STATIONS,
  trackSegments: [],
  trainTypes: OKADEN_SEIKIBASHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
