import type { LineDefinition } from '../../../types';
import { OYAMA_CABLE_STATIONS } from './stations';
import { OYAMA_CABLE_TRAIN_TYPES } from './trainTypes';

export const oyamaCableLine: LineDefinition = {
  id: 'oyama_cable',
  name: '大山ケーブルカー',
  shortName: '大山ケーブル',
  operator: '大山観光電鉄',
  area: 'kanto',
  lineColor: '#2e7d32',
  accentColor: '#d32f2f',
  defaultCars: 1,
  defaultBounds: [[35.418,139.2279],[35.4415,139.2545]],
  directionNames: {
  "inbound": "大山ケーブル方面",
  "outbound": "阿夫利神社方面",
  "inboundFull": "下り 大山ケーブル方面",
  "outboundFull": "上り 阿夫利神社方面",
  "inboundShort": "上り（大山ケーブル方面）",
  "outboundShort": "下り（阿夫利神社方面）"
},
  stations: OYAMA_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: OYAMA_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
