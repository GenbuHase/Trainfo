import type { LineDefinition } from '../../../types';
import { KUROBE_CABLE_STATIONS } from './stations';
import { KUROBE_CABLE_TRAIN_TYPES } from './trainTypes';

export const kurobeCableLine: LineDefinition = {
  id: 'kurobe_cable',
  name: '黒部ケーブルカー',
  shortName: '黒部ケーブル',
  operator: '立山黒部貫光',
  area: 'hokuriku',
  lineColor: '#005bac',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[36.5565,137.6401],[36.5771,137.6683]],
  directionNames: {
  "inbound": "黒部湖方面",
  "outbound": "黒部平方面",
  "inboundFull": "下り 黒部湖方面",
  "outboundFull": "上り 黒部平方面",
  "inboundShort": "上り（黒部湖方面）",
  "outboundShort": "下り（黒部平方面）"
},
  stations: KUROBE_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: KUROBE_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
