import type { LineDefinition } from '../../../types';
import { NANKAI_KOYA_STATIONS } from './stations';
import { NANKAI_KOYA_TRAIN_TYPES } from './trainTypes';

export const nankaiKoyaLine: LineDefinition = {
  id: 'nankai_koya',
  name: '南海高野線',
  shortName: '高野線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 6,
  defaultBounds: [[34.1997,135.4746],[34.698,135.625]],
  directionNames: {
  "inbound": "難波方面",
  "outbound": "橋本・極楽橋方面",
  "inboundFull": "天下茶屋・難波方面",
  "outboundFull": "中百舌鳥・河内長野・橋本・極楽橋方面",
  "inboundShort": "上り（難波方面）",
  "outboundShort": "下り（極楽橋方面）"
},
  stations: NANKAI_KOYA_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_KOYA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
