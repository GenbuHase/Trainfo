import type { LineDefinition } from '../../../types';
import { TOYAMA_CHITETSU_MAIN_STATIONS } from './stations';
import { TOYAMA_CHITETSU_MAIN_TRAIN_TYPES } from './trainTypes';

export const toyamaChitetsuMainLine: LineDefinition = {
  id: 'toyama_chitetsu_main',
  name: '富山地方鉄道本線',
  shortName: '地鉄本線',
  operator: '富山地方鉄道',
  area: 'hokuriku',
  lineColor: '#0073bc',
  accentColor: '#d32f2f',
  defaultCars: 2,
  defaultBounds: [[36.6827,137.1854],[36.8893,137.6137]],
  directionNames: {
  "inbound": "電鉄富山方面",
  "outbound": "宇奈月温泉方面",
  "inboundFull": "上り 電鉄富山方面",
  "outboundFull": "下り 上市・電鉄魚津・宇奈月温泉方面",
  "inboundShort": "上り（電鉄富山方面）",
  "outboundShort": "下り（宇奈月温泉方面）"
},
  stations: TOYAMA_CHITETSU_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: TOYAMA_CHITETSU_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
