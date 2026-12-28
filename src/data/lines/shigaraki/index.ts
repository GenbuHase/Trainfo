import type { LineDefinition } from '../../../types';
import { SHIGARAKI_STATIONS } from './stations';
import { SHIGARAKI_TRAIN_TYPES } from './trainTypes';

export const shigarakiLine: LineDefinition = {
  id: 'shigaraki',
  name: '信楽高原鐵道信楽線',
  shortName: '信楽線',
  operator: '信楽高原鐵道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[34.8668,136.0511],[34.9622,136.1638]],
  directionNames: {
  "inbound": "貴生川方面",
  "outbound": "信楽方面",
  "inboundFull": "貴生川方面",
  "outboundFull": "信楽方面",
  "inboundShort": "上り（貴生川方面）",
  "outboundShort": "下り（信楽方面）"
},
  stations: SHIGARAKI_STATIONS,
  trackSegments: [],
  trainTypes: SHIGARAKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
