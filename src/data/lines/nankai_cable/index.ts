import type { LineDefinition } from '../../../types';
import { NANKAI_CABLE_STATIONS } from './stations';
import { NANKAI_CABLE_TRAIN_TYPES } from './trainTypes';

export const nankaiCableLine: LineDefinition = {
  id: 'nankai_cable',
  name: '南海高野山ケーブル',
  shortName: '高野山ケーブル',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 1,
  defaultBounds: [[34.2177,135.5674],[34.2437,135.5919]],
  directionNames: {
  "inbound": "極楽橋方面",
  "outbound": "高野山方面",
  "inboundFull": "極楽橋方面",
  "outboundFull": "高野山方面",
  "inboundShort": "上り（極楽橋方面）",
  "outboundShort": "下り（高野山方面）"
},
  stations: NANKAI_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
