import type { LineDefinition } from '../../../types';
import { HANKYU_KOYO_STATIONS } from './stations';
import { HANKYU_KOYO_TRAIN_TYPES } from './trainTypes';

export const hankyuKoyoLine: LineDefinition = {
  id: 'hankyu_koyo',
  name: '阪急甲陽線',
  shortName: '甲陽線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 3,
  defaultBounds: [[34.7323,135.3182],[34.7708,135.3401]],
  directionNames: {
  "inbound": "夙川方面",
  "outbound": "甲陽園方面",
  "inboundFull": "夙川方面",
  "outboundFull": "甲陽園方面",
  "inboundShort": "上り（夙川方面）",
  "outboundShort": "下り（甲陽園方面）"
},
  stations: HANKYU_KOYO_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_KOYO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
