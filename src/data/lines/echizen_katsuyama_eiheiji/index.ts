import type { LineDefinition } from '../../../types';
import { ECHIZEN_KATSUYAMA_EIHEIJI_STATIONS } from './stations';
import { ECHIZEN_KATSUYAMA_EIHEIJI_TRAIN_TYPES } from './trainTypes';

export const echizenKatsuyamaEiheijiLine: LineDefinition = {
  id: 'echizen_katsuyama_eiheiji',
  name: 'えちぜん鉄道勝山永平寺線',
  shortName: '勝山永平寺線',
  operator: 'えちぜん鉄道',
  area: 'hokuriku',
  lineColor: '#0073bc',
  accentColor: '#00a0e9',
  defaultCars: 1,
  defaultBounds: [[36.0462,136.2024],[36.108,136.5135]],
  directionNames: {
  "inbound": "福井方面",
  "outbound": "勝山方面",
  "inboundFull": "上り 福井方面",
  "outboundFull": "下り 永平寺口・勝山方面",
  "inboundShort": "上り（福井方面）",
  "outboundShort": "下り（勝山方面）"
},
  stations: ECHIZEN_KATSUYAMA_EIHEIJI_STATIONS,
  trackSegments: [],
  trainTypes: ECHIZEN_KATSUYAMA_EIHEIJI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
