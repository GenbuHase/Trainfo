import type { LineDefinition } from '../../../types';
import { JR_JOHANA_STATIONS } from './stations';
import { JR_JOHANA_TRAIN_TYPES } from './trainTypes';

export const jrJohanaLine: LineDefinition = {
  id: 'jr_johana',
  name: 'JR城端線',
  shortName: '城端線',
  operator: 'JR西日本',
  area: 'hokuriku',
  lineColor: '#8d5025',
  accentColor: '#8d5025',
  defaultCars: 2,
  defaultBounds: [[36.5046,136.8677],[36.759,137.0257]],
  directionNames: {
  "inbound": "高岡方面",
  "outbound": "城端方面",
  "inboundFull": "上り 高岡方面",
  "outboundFull": "下り 砺波・福光・城端方面",
  "inboundShort": "上り（高岡方面）",
  "outboundShort": "下り（城端方面）"
},
  stations: JR_JOHANA_STATIONS,
  trackSegments: [],
  trainTypes: JR_JOHANA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
