import type { LineDefinition } from '../../../types';
import { SHINTETSU_KOBE_KOSOKU_STATIONS } from './stations';
import { SHINTETSU_KOBE_KOSOKU_TRAIN_TYPES } from './trainTypes';

export const shintetsuKobeKosokuLine: LineDefinition = {
  id: 'shintetsu_kobe_kosoku',
  name: '神戸電鉄神戸高速線',
  shortName: '神鉄神戸高速線',
  operator: '神戸電鉄',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 4,
  defaultBounds: [[34.6664,135.1561],[34.6893,135.1793]],
  directionNames: {
  "inbound": "新開地方面",
  "outbound": "湊川・有馬口・三田・粟生方面",
  "inboundFull": "新開地方面",
  "outboundFull": "湊川・鈴蘭台・三田・粟生方面",
  "inboundShort": "上り（新開地方面）",
  "outboundShort": "下り（湊川方面）"
},
  stations: SHINTETSU_KOBE_KOSOKU_STATIONS,
  trackSegments: [],
  trainTypes: SHINTETSU_KOBE_KOSOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
