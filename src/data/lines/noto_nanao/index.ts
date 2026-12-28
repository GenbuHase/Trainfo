import type { LineDefinition } from '../../../types';
import { NOTO_NANAO_STATIONS } from './stations';
import { NOTO_NANAO_TRAIN_TYPES } from './trainTypes';

export const notoNanaoLine: LineDefinition = {
  id: 'noto_nanao',
  name: 'のと鉄道七尾線',
  shortName: 'のと鉄道',
  operator: 'のと鉄道',
  area: 'hokuriku',
  lineColor: '#0068b7',
  accentColor: '#e60012',
  defaultCars: 1,
  defaultBounds: [[37.027,136.8435],[37.243,136.9741]],
  directionNames: {
  "inbound": "七尾方面",
  "outbound": "穴水方面",
  "inboundFull": "上り 和倉温泉・七尾方面",
  "outboundFull": "下り 和倉温泉・穴水方面",
  "inboundShort": "上り（七尾方面）",
  "outboundShort": "下り（穴水方面）"
},
  stations: NOTO_NANAO_STATIONS,
  trackSegments: [],
  trainTypes: NOTO_NANAO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
