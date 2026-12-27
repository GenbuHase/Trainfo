import type { LineDefinition } from '../../../types';
import { KEIHAN_CABLE_STATIONS } from './stations';
import { KEIHAN_CABLE_TRAIN_TYPES } from './trainTypes';

export const keihanCableLine: LineDefinition = {
  id: 'keihan_cable',
  name: '石清水八幡宮参道ケーブル',
  shortName: '参道ケーブル',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[34.8711,135.6895],[34.8945,135.7098]],
  directionNames: {
  "inbound": "ケーブル八幡宮口方面",
  "outbound": "ケーブル八幡宮山上方面",
  "inboundFull": "ケーブル八幡宮口方面",
  "outboundFull": "ケーブル八幡宮山上方面",
  "inboundShort": "上り（八幡宮口方面）",
  "outboundShort": "下り（八幡宮山上方面）"
},
  stations: KEIHAN_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
