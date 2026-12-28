import type { LineDefinition } from '../../../types';
import { SHINTETSU_KOENTOSHI_STATIONS } from './stations';
import { SHINTETSU_KOENTOSHI_TRAIN_TYPES } from './trainTypes';

export const shintetsuKoentoshiLine: LineDefinition = {
  id: 'shintetsu_koentoshi',
  name: '神戸電鉄公園都市線',
  shortName: '公園都市線',
  operator: '神戸電鉄',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 3,
  defaultBounds: [[34.8663,135.1737],[34.9198,135.2294]],
  directionNames: {
  "inbound": "横山・三田方面",
  "outbound": "ウッディタウン中央方面",
  "inboundFull": "横山・三田方面",
  "outboundFull": "フラワータウン・ウッディタウン中央方面",
  "inboundShort": "上り（三田方面）",
  "outboundShort": "下り（ウッディタウン中央方面）"
},
  stations: SHINTETSU_KOENTOSHI_STATIONS,
  trackSegments: [],
  trainTypes: SHINTETSU_KOENTOSHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
