import type { LineDefinition } from '../../../types';
import { TATEYAMA_CABLE_STATIONS } from './stations';
import { TATEYAMA_CABLE_TRAIN_TYPES } from './trainTypes';

export const tateyamaCableLine: LineDefinition = {
  id: 'tateyama_cable',
  name: '立山ケーブルカー',
  shortName: '立山ケーブル',
  operator: '立山黒部貫光',
  area: 'hokuriku',
  lineColor: '#0073bc',
  accentColor: '#009944',
  defaultCars: 1,
  defaultBounds: [[36.5733,137.4354],[36.5933,137.4686]],
  directionNames: {
  "inbound": "立山方面",
  "outbound": "美女平方面",
  "inboundFull": "下り 立山駅方面",
  "outboundFull": "上り 美女平方面",
  "inboundShort": "上り（立山方面）",
  "outboundShort": "下り（美女平方面）"
},
  stations: TATEYAMA_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: TATEYAMA_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
