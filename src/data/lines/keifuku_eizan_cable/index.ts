import type { LineDefinition } from '../../../types';
import { KEIFUKU_EIZAN_CABLE_STATIONS } from './stations';
import { KEIFUKU_EIZAN_CABLE_TRAIN_TYPES } from './trainTypes';

export const keifukuEizanCableLine: LineDefinition = {
  id: 'keifuku_eizan_cable',
  name: '叡山ケーブル',
  shortName: '叡山ケーブル',
  operator: '京福電気鉄道',
  area: 'kansai',
  lineColor: '#2e7d32',
  accentColor: '#d32f2f',
  defaultCars: 1,
  defaultBounds: [[35.0542,135.7987],[35.0769,135.8323]],
  directionNames: {
  "inbound": "ケーブル八瀬方面",
  "outbound": "ケーブル比叡方面",
  "inboundFull": "ケーブル八瀬方面",
  "outboundFull": "ケーブル比叡方面",
  "inboundShort": "上り（ケーブル八瀬方面）",
  "outboundShort": "下り（ケーブル比叡方面）"
},
  stations: KEIFUKU_EIZAN_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: KEIFUKU_EIZAN_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
