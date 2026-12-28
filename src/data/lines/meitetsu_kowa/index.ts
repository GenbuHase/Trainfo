import type { LineDefinition } from '../../../types';
import { MEITETSU_KOWA_STATIONS } from './stations';
import { MEITETSU_KOWA_TRAIN_TYPES } from './trainTypes';

export const meitetsuKowaLine: LineDefinition = {
  id: 'meitetsu_kowa',
  name: '名鉄河和線',
  shortName: '河和線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 4,
  defaultBounds: [[34.7586,136.8828],[35.0399,136.9359]],
  directionNames: {
  "inbound": "太田川・名鉄名古屋方面",
  "outbound": "知多半田・河和・内海方面",
  "inboundFull": "太田川・神宮前・名鉄名古屋方面",
  "outboundFull": "知多半田・富貴・河和・内海方面",
  "inboundShort": "上り（太田川方面）",
  "outboundShort": "下り（河和方面）"
},
  stations: MEITETSU_KOWA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_KOWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
