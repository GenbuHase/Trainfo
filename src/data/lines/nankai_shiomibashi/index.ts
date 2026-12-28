import type { LineDefinition } from '../../../types';
import { NANKAI_SHIOMIBASHI_STATIONS } from './stations';
import { NANKAI_SHIOMIBASHI_TRAIN_TYPES } from './trainTypes';

export const nankaiShiomibashiLine: LineDefinition = {
  id: 'nankai_shiomibashi',
  name: '南海汐見橋線',
  shortName: '汐見橋線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 2,
  defaultBounds: [[34.6195,135.4731],[34.678,135.5046]],
  directionNames: {
  "inbound": "汐見橋方面",
  "outbound": "岸里玉出方面",
  "inboundFull": "汐見橋方面",
  "outboundFull": "岸里玉出方面",
  "inboundShort": "上り（汐見橋方面）",
  "outboundShort": "下り（岸里玉出方面）"
},
  stations: NANKAI_SHIOMIBASHI_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_SHIOMIBASHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
