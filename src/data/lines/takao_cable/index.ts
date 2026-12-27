import type { LineDefinition } from '../../../types';
import { TAKAO_CABLE_STATIONS } from './stations';
import { TAKAO_CABLE_TRAIN_TYPES } from './trainTypes';

export const takaoCableLine: LineDefinition = {
  id: 'takao_cable',
  name: '高尾山ケーブルカー',
  shortName: '高尾山ケーブル',
  operator: '高尾登山電鉄',
  area: 'kanto',
  lineColor: '#2e7d32',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[35.6211,139.2462],[35.6411,139.2769]],
  directionNames: {
  "inbound": "清滝方面",
  "outbound": "高尾山方面",
  "inboundFull": "下り 清滝方面",
  "outboundFull": "上り 高尾山方面",
  "inboundShort": "上り（清滝方面）",
  "outboundShort": "下り（高尾山方面）"
},
  stations: TAKAO_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: TAKAO_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
