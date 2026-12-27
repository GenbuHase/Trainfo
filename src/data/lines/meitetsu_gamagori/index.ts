import type { LineDefinition } from '../../../types';
import { MEITETSU_GAMAGORI_STATIONS } from './stations';
import { MEITETSU_GAMAGORI_TRAIN_TYPES } from './trainTypes';

export const meitetsuGamagoriLine: LineDefinition = {
  id: 'meitetsu_gamagori',
  name: '名鉄蒲郡線',
  shortName: '蒲郡線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#6f42c1',
  accentColor: '#6f42c1',
  defaultCars: 2,
  defaultBounds: [[34.7785,137.0586],[34.8356,137.2381]],
  directionNames: {
  "inbound": "吉良吉田方面",
  "outbound": "蒲郡方面",
  "inboundFull": "吉良吉田方面",
  "outboundFull": "蒲郡方面",
  "inboundShort": "上り（吉良吉田方面）",
  "outboundShort": "下り（蒲郡方面）"
},
  stations: MEITETSU_GAMAGORI_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_GAMAGORI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
