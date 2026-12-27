import type { LineDefinition } from '../../../types';
import { HANKYU_KYOTO_STATIONS } from './stations';
import { HANKYU_KYOTO_TRAIN_TYPES } from './trainTypes';

export const hankyuKyotoLine: LineDefinition = {
  id: 'hankyu_kyoto',
  name: '阪急京都本線',
  shortName: '京都本線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 8,
  defaultBounds: [[34.6815,135.4591],[35.0276,135.7926]],
  directionNames: {
  "inbound": "大阪梅田方面",
  "outbound": "高槻市・桂・京都河原町方面",
  "inboundFull": "十三・大阪梅田・天下茶屋方面",
  "outboundFull": "淡路・高槻市・桂・京都河原町方面",
  "inboundShort": "上り（大阪梅田方面）",
  "outboundShort": "下り（京都河原町方面）"
},
  stations: HANKYU_KYOTO_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_KYOTO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
