import type { LineDefinition } from '../../../types';
import { ASUNAROU_UTSUBE_STATIONS } from './stations';
import { ASUNAROU_UTSUBE_TRAIN_TYPES } from './trainTypes';

export const asunarouUtsubeLine: LineDefinition = {
  id: 'asunarou_utsube',
  name: '四日市あすなろう鉄道内部線',
  shortName: '内部線',
  operator: '四日市あすなろう鉄道',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#e60012',
  defaultCars: 3,
  defaultBounds: [[34.9155,136.5769],[34.9757,136.6283]],
  directionNames: {
  "inbound": "あすなろう四日市方面",
  "outbound": "内部方面",
  "inboundFull": "上り あすなろう四日市方面",
  "outboundFull": "下り 内部方面",
  "inboundShort": "上り（四日市方面）",
  "outboundShort": "下り（内部方面）"
},
  stations: ASUNAROU_UTSUBE_STATIONS,
  trackSegments: [],
  trainTypes: ASUNAROU_UTSUBE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
