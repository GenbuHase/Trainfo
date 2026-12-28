import type { LineDefinition } from '../../../types';
import { TENHAMA_STATIONS } from './stations';
import { TENHAMA_TRAIN_TYPES } from './trainTypes';

export const tenhamaLine: LineDefinition = {
  id: 'tenhama',
  name: '天竜浜名湖鉄道天竜浜名湖線',
  shortName: '天竜浜名湖線',
  operator: '天竜浜名湖鉄道',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#2e7d32',
  defaultCars: 1,
  defaultBounds: [[34.7124,137.4419],[34.8703,138.057]],
  directionNames: {
  "inbound": "掛川方面",
  "outbound": "新所原方面",
  "inboundFull": "上り 天竜二俣・掛川方面",
  "outboundFull": "下り 西鹿島・新所原方面",
  "inboundShort": "上り（掛川方面）",
  "outboundShort": "下り（新所原方面）"
},
  stations: TENHAMA_STATIONS,
  trackSegments: [],
  trainTypes: TENHAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
