import type { LineDefinition } from '../../../types';
import { SHINTETSU_AO_STATIONS } from './stations';
import { SHINTETSU_AO_TRAIN_TYPES } from './trainTypes';

export const shintetsuAoLine: LineDefinition = {
  id: 'shintetsu_ao',
  name: '神戸電鉄粟生線',
  shortName: '粟生線',
  operator: '神戸電鉄',
  area: 'kansai',
  lineColor: '#2e7d32',
  accentColor: '#2e7d32',
  defaultCars: 3,
  defaultBounds: [[34.7132,134.8906],[34.8673,135.1648]],
  directionNames: {
  "inbound": "鈴蘭台・新開地方面",
  "outbound": "志染・小野・粟生方面",
  "inboundFull": "鈴蘭台・湊川・新開地方面",
  "outboundFull": "押部谷・志染・小野・粟生方面",
  "inboundShort": "上り（鈴蘭台方面）",
  "outboundShort": "下り（粟生方面）"
},
  stations: SHINTETSU_AO_STATIONS,
  trackSegments: [],
  trainTypes: SHINTETSU_AO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
