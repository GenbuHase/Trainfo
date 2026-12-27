import type { LineDefinition } from '../../../types';
import { TSUKUBA_CABLE_STATIONS } from './stations';
import { TSUKUBA_CABLE_TRAIN_TYPES } from './trainTypes';

export const tsukubaCableLine: LineDefinition = {
  id: 'tsukuba_cable',
  name: '筑波山ケーブルカー',
  shortName: '筑波山ケーブル',
  operator: '筑波観光鉄道',
  area: 'kanto',
  lineColor: '#d32f2f',
  accentColor: '#2e7d32',
  defaultCars: 1,
  defaultBounds: [[36.2046,140.0901],[36.2358,140.1108]],
  directionNames: {
  "inbound": "宮脇方面",
  "outbound": "筑波山頂方面",
  "inboundFull": "下り 宮脇方面",
  "outboundFull": "上り 筑波山頂方面",
  "inboundShort": "上り（宮脇方面）",
  "outboundShort": "下り（筑波山頂方面）"
},
  stations: TSUKUBA_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: TSUKUBA_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
