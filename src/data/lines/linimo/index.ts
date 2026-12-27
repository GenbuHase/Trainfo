import type { LineDefinition } from '../../../types';
import { LINIMO_STATIONS } from './stations';
import { LINIMO_TRAIN_TYPES } from './trainTypes';

export const linimoLine: LineDefinition = {
  id: 'linimo',
  name: 'リニモ（東部丘陵線）',
  shortName: 'リニモ',
  operator: '愛知高速交通',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#22ac38',
  defaultCars: 3,
  defaultBounds: [[35.1616,137.0118],[35.1921,137.1169]],
  directionNames: {
  "inbound": "藤が丘方面",
  "outbound": "八草方面",
  "inboundFull": "藤が丘方面",
  "outboundFull": "愛・地球博記念公園・八草方面",
  "inboundShort": "上り（藤が丘方面）",
  "outboundShort": "下り（八草方面）"
},
  stations: LINIMO_STATIONS,
  trackSegments: [],
  trainTypes: LINIMO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
