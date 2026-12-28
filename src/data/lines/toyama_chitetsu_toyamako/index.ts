import type { LineDefinition } from '../../../types';
import { TOYAMA_CHITETSU_TOYAMAKO_STATIONS } from './stations';
import { TOYAMA_CHITETSU_TOYAMAKO_TRAIN_TYPES } from './trainTypes';

export const toyamaChitetsuToyamakoLine: LineDefinition = {
  id: 'toyama_chitetsu_toyamako',
  name: '富山地方鉄道富山港線',
  shortName: '富山港線',
  operator: '富山地方鉄道',
  area: 'hokuriku',
  lineColor: '#00a960',
  accentColor: '#00a0e9',
  defaultCars: 1,
  defaultBounds: [[36.6916,137.2029],[36.7715,137.244]],
  directionNames: {
  "inbound": "富山駅方面",
  "outbound": "岩瀬浜方面",
  "inboundFull": "上り 富山駅・南富山駅前・富山大学前方面",
  "outboundFull": "下り 岩瀬浜方面",
  "inboundShort": "上り（富山駅方面）",
  "outboundShort": "下り（岩瀬浜方面）"
},
  stations: TOYAMA_CHITETSU_TOYAMAKO_STATIONS,
  trackSegments: [],
  trainTypes: TOYAMA_CHITETSU_TOYAMAKO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
