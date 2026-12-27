import type { LineDefinition } from '../../../types';
import { OSAKA_MONORAIL_SAITO_STATIONS } from './stations';
import { OSAKA_MONORAIL_SAITO_TRAIN_TYPES } from './trainTypes';

export const osakaMonorailSaitoLine: LineDefinition = {
  id: 'osaka_monorail_saito',
  name: '大阪モノレール彩都線',
  shortName: '彩都線',
  operator: '大阪モノレール',
  area: 'kansai',
  lineColor: '#9b7cb6',
  accentColor: '#9b7cb6',
  defaultCars: 4,
  defaultBounds: [[34.7969,135.5128],[34.8653,135.5495]],
  directionNames: {
  "inbound": "万博記念公園方面",
  "outbound": "彩都西方面",
  "inboundFull": "万博記念公園・千里中央方面",
  "outboundFull": "彩都西方面",
  "inboundShort": "上り（万博記念公園方面）",
  "outboundShort": "下り（彩都西方面）"
},
  stations: OSAKA_MONORAIL_SAITO_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_MONORAIL_SAITO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
