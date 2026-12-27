import type { LineDefinition } from '../../../types';
import { TOYAMA_CHITETSU_TATEYAMA_STATIONS } from './stations';
import { TOYAMA_CHITETSU_TATEYAMA_TRAIN_TYPES } from './trainTypes';

export const toyamaChitetsuTateyamaLine: LineDefinition = {
  id: 'toyama_chitetsu_tateyama',
  name: '富山地方鉄道立山線',
  shortName: '立山線',
  operator: '富山地方鉄道',
  area: 'hokuriku',
  lineColor: '#2e7d32',
  accentColor: '#d32f2f',
  defaultCars: 2,
  defaultBounds: [[36.563,137.3038],[36.709,137.4559]],
  directionNames: {
  "inbound": "寺田・電鉄富山方面",
  "outbound": "立山方面",
  "inboundFull": "上り 岩峅寺・寺田・電鉄富山方面",
  "outboundFull": "下り 岩峅寺・立山方面",
  "inboundShort": "上り（電鉄富山方面）",
  "outboundShort": "下り（立山方面）"
},
  stations: TOYAMA_CHITETSU_TATEYAMA_STATIONS,
  trackSegments: [],
  trainTypes: TOYAMA_CHITETSU_TATEYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
