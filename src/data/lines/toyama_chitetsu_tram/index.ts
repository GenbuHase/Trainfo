import type { LineDefinition } from '../../../types';
import { TOYAMA_CHITETSU_TRAM_STATIONS } from './stations';
import { TOYAMA_CHITETSU_TRAM_TRAIN_TYPES } from './trainTypes';

export const toyamaChitetsuTramLine: LineDefinition = {
  id: 'toyama_chitetsu_tram',
  name: '富山地方鉄道富山軌道線',
  shortName: '富山軌道線',
  operator: '富山地方鉄道',
  area: 'hokuriku',
  lineColor: '#0073bc',
  accentColor: '#00a0e9',
  defaultCars: 1,
  defaultBounds: [[36.6607,137.1811],[36.7116,137.2307]],
  directionNames: {
  "inbound": "南富山駅前・大学前方面",
  "outbound": "富山駅・岩瀬浜方面",
  "inboundFull": "南富山駅前・環状線・富山大学前方面",
  "outboundFull": "富山駅・岩瀬浜方面",
  "inboundShort": "上り（南富山方面）",
  "outboundShort": "下り（富山駅方面）"
},
  stations: TOYAMA_CHITETSU_TRAM_STATIONS,
  trackSegments: [],
  trainTypes: TOYAMA_CHITETSU_TRAM_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
