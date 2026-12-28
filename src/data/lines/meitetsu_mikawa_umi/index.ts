import type { LineDefinition } from '../../../types';
import { MEITETSU_MIKAWA_UMI_STATIONS } from './stations';
import { MEITETSU_MIKAWA_UMI_TRAIN_TYPES } from './trainTypes';

export const meitetsuMikawaUmiLine: LineDefinition = {
  id: 'meitetsu_mikawa_umi',
  name: '名鉄三河線（海線）',
  shortName: '三河線（海線）',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#6f42c1',
  accentColor: '#6f42c1',
  defaultCars: 4,
  defaultBounds: [[34.8633,136.9756],[35.0164,137.0499]],
  directionNames: {
  "inbound": "知立方面",
  "outbound": "刈谷・碧南方面",
  "inboundFull": "知立方面",
  "outboundFull": "刈谷・三河高浜・碧南方面",
  "inboundShort": "上り（知立方面）",
  "outboundShort": "下り（碧南方面）"
},
  stations: MEITETSU_MIKAWA_UMI_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_MIKAWA_UMI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
