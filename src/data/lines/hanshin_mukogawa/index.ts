import type { LineDefinition } from '../../../types';
import { HANSHIN_MUKOGAWA_STATIONS } from './stations';
import { HANSHIN_MUKOGAWA_TRAIN_TYPES } from './trainTypes';

export const hanshinMukogawaLine: LineDefinition = {
  id: 'hanshin_mukogawa',
  name: '阪神武庫川線',
  shortName: '武庫川線',
  operator: '阪神電気鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 2,
  defaultBounds: [[34.695,135.3647],[34.7285,135.3914]],
  directionNames: {
  "inbound": "武庫川方面",
  "outbound": "武庫川団地前方面",
  "inboundFull": "武庫川方面",
  "outboundFull": "武庫川団地前方面",
  "inboundShort": "上り（武庫川方面）",
  "outboundShort": "下り（武庫川団地前方面）"
},
  stations: HANSHIN_MUKOGAWA_STATIONS,
  trackSegments: [],
  trainTypes: HANSHIN_MUKOGAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
