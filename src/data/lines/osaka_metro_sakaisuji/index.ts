import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_SAKAISUJI_STATIONS } from './stations';
import { OSAKA_METRO_SAKAISUJI_TRAIN_TYPES } from './trainTypes';

export const osakaMetroSakaisujiLine: LineDefinition = {
  id: 'osaka_metro_sakaisuji',
  name: 'Osaka Metro堺筋線',
  shortName: '堺筋線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#814721',
  accentColor: '#814721',
  defaultCars: 8,
  defaultBounds: [[34.6277,135.4871],[34.7198,135.521]],
  directionNames: {
  "inbound": "天神橋筋六丁目・北千里・高槻市方面",
  "outbound": "天下茶屋方面",
  "inboundFull": "天神橋筋六丁目・淡路・北千里・高槻市方面",
  "outboundFull": "堺筋本町・日本橋・天下茶屋方面",
  "inboundShort": "上り（天神橋筋六丁目方面）",
  "outboundShort": "下り（天下茶屋方面）"
},
  stations: OSAKA_METRO_SAKAISUJI_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_SAKAISUJI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
