import type { LineDefinition } from '../../../types';
import { HANSHIN_NAMBA_STATIONS } from './stations';
import { HANSHIN_NAMBA_TRAIN_TYPES } from './trainTypes';

export const hanshinNambaLine: LineDefinition = {
  id: 'hanshin_namba',
  name: '阪神なんば線',
  shortName: '阪神なんば線',
  operator: '阪神電気鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 6,
  defaultBounds: [[34.6572,135.4074],[34.7286,135.5078]],
  directionNames: {
  "inbound": "尼崎・神戸三宮方面",
  "outbound": "大阪難波・近鉄奈良方面",
  "inboundFull": "西九条・尼崎・神戸三宮方面",
  "outboundFull": "大阪難波・生駒・近鉄奈良方面",
  "inboundShort": "上り（尼崎方面）",
  "outboundShort": "下り（大阪難波方面）"
},
  stations: HANSHIN_NAMBA_STATIONS,
  trackSegments: [],
  trainTypes: HANSHIN_NAMBA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
