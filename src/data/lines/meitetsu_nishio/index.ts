import type { LineDefinition } from '../../../types';
import { MEITETSU_NISHIO_STATIONS } from './stations';
import { MEITETSU_NISHIO_TRAIN_TYPES } from './trainTypes';

export const meitetsuNishioLine: LineDefinition = {
  id: 'meitetsu_nishio',
  name: '名鉄西尾線',
  shortName: '西尾線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#6f42c1',
  accentColor: '#6f42c1',
  defaultCars: 4,
  defaultBounds: [[34.7785,137.0386],[35.0025,137.1026]],
  directionNames: {
  "inbound": "新安城・名鉄名古屋方面",
  "outbound": "西尾・吉良吉田方面",
  "inboundFull": "新安城・名鉄名古屋方面",
  "outboundFull": "西尾・吉良吉田方面",
  "inboundShort": "上り（新安城方面）",
  "outboundShort": "下り（吉良吉田方面）"
},
  stations: MEITETSU_NISHIO_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_NISHIO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
