import type { LineDefinition } from '../../../types';
import { ASUNAROU_HACHIOJI_STATIONS } from './stations';
import { ASUNAROU_HACHIOJI_TRAIN_TYPES } from './trainTypes';

export const asunarouHachiojiLine: LineDefinition = {
  id: 'asunarou_hachioji',
  name: '四日市あすなろう鉄道八王子線',
  shortName: '八王子線',
  operator: '四日市あすなろう鉄道',
  area: 'tokai',
  lineColor: '#009944',
  accentColor: '#0073bc',
  defaultCars: 2,
  defaultBounds: [[34.9429,136.5811],[34.9658,136.6143]],
  directionNames: {
  "inbound": "日永・四日市方面",
  "outbound": "西日野方面",
  "inboundFull": "上り 日永・あすなろう四日市方面",
  "outboundFull": "下り 西日野方面",
  "inboundShort": "上り（四日市方面）",
  "outboundShort": "下り（西日野方面）"
},
  stations: ASUNAROU_HACHIOJI_STATIONS,
  trackSegments: [],
  trainTypes: ASUNAROU_HACHIOJI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
