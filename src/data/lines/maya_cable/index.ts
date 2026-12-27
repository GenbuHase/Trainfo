import type { LineDefinition } from '../../../types';
import { MAYA_CABLE_STATIONS } from './stations';
import { MAYA_CABLE_TRAIN_TYPES } from './trainTypes';

export const mayaCableLine: LineDefinition = {
  id: 'maya_cable',
  name: '摩耶ケーブル',
  shortName: '摩耶ケーブル',
  operator: 'こうべ未来都市機構',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#0073bc',
  defaultCars: 1,
  defaultBounds: [[34.71,135.2021],[34.7373,135.2261]],
  directionNames: {
  "inbound": "摩耶ケーブル方面",
  "outbound": "虹の駅方面",
  "inboundFull": "下り 摩耶ケーブル方面",
  "outboundFull": "上り 虹の駅方面",
  "inboundShort": "上り（摩耶ケーブル方面）",
  "outboundShort": "下り（虹の駅方面）"
},
  stations: MAYA_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: MAYA_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
