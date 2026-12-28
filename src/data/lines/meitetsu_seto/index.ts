import type { LineDefinition } from '../../../types';
import { MEITETSU_SETO_STATIONS } from './stations';
import { MEITETSU_SETO_TRAIN_TYPES } from './trainTypes';

export const meitetsuSetoLine: LineDefinition = {
  id: 'meitetsu_seto',
  name: '名鉄瀬戸線',
  shortName: '瀬戸線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#e60012',
  accentColor: '#e60012',
  defaultCars: 4,
  defaultBounds: [[35.1606,136.8934],[35.2356,137.112]],
  directionNames: {
  "inbound": "栄町方面",
  "outbound": "大曽根・尾張瀬戸方面",
  "inboundFull": "栄町方面",
  "outboundFull": "大曽根・尾張旭・尾張瀬戸方面",
  "inboundShort": "上り（栄町方面）",
  "outboundShort": "下り（尾張瀬戸方面）"
},
  stations: MEITETSU_SETO_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_SETO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
