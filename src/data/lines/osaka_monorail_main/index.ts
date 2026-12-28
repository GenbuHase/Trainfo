import type { LineDefinition } from '../../../types';
import { OSAKA_MONORAIL_MAIN_STATIONS } from './stations';
import { OSAKA_MONORAIL_MAIN_TRAIN_TYPES } from './trainTypes';

export const osakaMonorailMainLine: LineDefinition = {
  id: 'osaka_monorail_main',
  name: '大阪モノレール本線',
  shortName: 'モノレール本線',
  operator: '大阪モノレール',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#e65100',
  defaultCars: 4,
  defaultBounds: [[34.7281,135.4307],[34.818,135.5939]],
  directionNames: {
  "inbound": "大阪空港方面",
  "outbound": "門真市方面",
  "inboundFull": "千里中央・大阪空港方面",
  "outboundFull": "万博記念公園・南茨木・門真市方面",
  "inboundShort": "上り（大阪空港方面）",
  "outboundShort": "下り（門真市方面）"
},
  stations: OSAKA_MONORAIL_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_MONORAIL_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
