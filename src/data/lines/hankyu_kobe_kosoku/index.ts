import type { LineDefinition } from '../../../types';
import { HANKYU_KOBE_KOSOKU_STATIONS } from './stations';
import { HANKYU_KOBE_KOSOKU_TRAIN_TYPES } from './trainTypes';

export const hankyuKobeKosokuLine: LineDefinition = {
  id: 'hankyu_kobe_kosoku',
  name: '阪急神戸高速線',
  shortName: '阪急神戸高速線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 8,
  defaultBounds: [[34.6688,135.1637],[34.7031,135.2029]],
  directionNames: {
  "inbound": "神戸三宮・大阪梅田方面",
  "outbound": "高速神戸・新開地方面",
  "inboundFull": "神戸三宮・西宮北口・大阪梅田方面",
  "outboundFull": "高速神戸・新開地方面",
  "inboundShort": "上り（神戸三宮方面）",
  "outboundShort": "下り（新開地方面）"
},
  stations: HANKYU_KOBE_KOSOKU_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_KOBE_KOSOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
