import type { LineDefinition } from '../../../types';
import { AMANOHASHIDATE_CABLE_STATIONS } from './stations';
import { AMANOHASHIDATE_CABLE_TRAIN_TYPES } from './trainTypes';

export const amanohashidateCableLine: LineDefinition = {
  id: 'amanohashidate_cable',
  name: '天橋立ケーブルカー',
  shortName: '天橋立ケーブル',
  operator: '丹後海陸交通',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[35.5732,135.1853],[35.5965,135.2059]],
  directionNames: {
  "inbound": "府中方面",
  "outbound": "傘松方面",
  "inboundFull": "下り 府中方面",
  "outboundFull": "上り 傘松方面",
  "inboundShort": "上り（府中方面）",
  "outboundShort": "下り（傘松方面）"
},
  stations: AMANOHASHIDATE_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: AMANOHASHIDATE_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
