import type { LineDefinition } from '../../../types';
import { HANKYU_IMAZU_NORTH_STATIONS } from './stations';
import { HANKYU_IMAZU_NORTH_TRAIN_TYPES } from './trainTypes';

export const hankyuImazuNorthLine: LineDefinition = {
  id: 'hankyu_imazu_north',
  name: '阪急今津線（北線）',
  shortName: '今津北線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 6,
  defaultBounds: [[34.736,135.3299],[34.8208,135.3697]],
  directionNames: {
  "inbound": "宝塚方面",
  "outbound": "西宮北口方面",
  "inboundFull": "逆瀬川・宝塚方面",
  "outboundFull": "西宮北口方面",
  "inboundShort": "上り（宝塚方面）",
  "outboundShort": "下り（西宮北口方面）"
},
  stations: HANKYU_IMAZU_NORTH_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_IMAZU_NORTH_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
