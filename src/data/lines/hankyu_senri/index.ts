import type { LineDefinition } from '../../../types';
import { HANKYU_SENRI_STATIONS } from './stations';
import { HANKYU_SENRI_TRAIN_TYPES } from './trainTypes';

export const hankyuSenriLine: LineDefinition = {
  id: 'hankyu_senri',
  name: '阪急千里線',
  shortName: '千里線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 8,
  defaultBounds: [[34.6998,135.4954],[34.83,135.5301]],
  directionNames: {
  "inbound": "天神橋筋六丁目・天下茶屋方面",
  "outbound": "淡路・北千里方面",
  "inboundFull": "天神橋筋六丁目・日本橋・天下茶屋方面",
  "outboundFull": "淡路・山田・北千里方面",
  "inboundShort": "上り（天神橋筋六丁目方面）",
  "outboundShort": "下り（北千里方面）"
},
  stations: HANKYU_SENRI_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_SENRI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
