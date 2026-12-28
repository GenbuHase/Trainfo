import type { LineDefinition } from '../../../types';
import { KUROBE_GORGE_STATIONS } from './stations';
import { KUROBE_GORGE_TRAIN_TYPES } from './trainTypes';

export const kurobeGorgeLine: LineDefinition = {
  id: 'kurobe_gorge',
  name: '黒部峡谷鉄道本線',
  shortName: '黒部峡谷鉄道',
  operator: '黒部峡谷鉄道',
  area: 'hokuriku',
  lineColor: '#e65100',
  accentColor: '#1e3a8a',
  defaultCars: 10,
  defaultBounds: [[36.6867,137.5752],[36.8254,137.6682]],
  directionNames: {
  "inbound": "宇奈月方面",
  "outbound": "欅平方面",
  "inboundFull": "上り 宇奈月方面",
  "outboundFull": "下り 鐘釣・欅平方面",
  "inboundShort": "上り（宇奈月方面）",
  "outboundShort": "下り（欅平方面）"
},
  stations: KUROBE_GORGE_STATIONS,
  trackSegments: [],
  trainTypes: KUROBE_GORGE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
