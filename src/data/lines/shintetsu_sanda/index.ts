import type { LineDefinition } from '../../../types';
import { SHINTETSU_SANDA_STATIONS } from './stations';
import { SHINTETSU_SANDA_TRAIN_TYPES } from './trainTypes';

export const shintetsuSandaLine: LineDefinition = {
  id: 'shintetsu_sanda',
  name: '神戸電鉄三田線',
  shortName: '三田線',
  operator: '神戸電鉄',
  area: 'kansai',
  lineColor: '#d32f2f',
  accentColor: '#d32f2f',
  defaultCars: 4,
  defaultBounds: [[34.7865,135.2062],[34.8983,135.2403]],
  directionNames: {
  "inbound": "有馬口・新開地方面",
  "outbound": "三田方面",
  "inboundFull": "有馬口・鈴蘭台・新開地方面",
  "outboundFull": "岡場・横山・三田方面",
  "inboundShort": "上り（有馬口方面）",
  "outboundShort": "下り（三田方面）"
},
  stations: SHINTETSU_SANDA_STATIONS,
  trackSegments: [],
  trainTypes: SHINTETSU_SANDA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
