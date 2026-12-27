import type { LineDefinition } from '../../../types';
import { HANKYU_KOBE_STATIONS } from './stations';
import { HANKYU_KOBE_TRAIN_TYPES } from './trainTypes';

export const hankyuKobeLine: LineDefinition = {
  id: 'hankyu_kobe',
  name: '阪急神戸本線',
  shortName: '神戸本線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 8,
  defaultBounds: [[34.6831,135.1685],[34.7629,135.5225]],
  directionNames: {
  "inbound": "大阪梅田方面",
  "outbound": "神戸三宮・新開地方面",
  "inboundFull": "西宮北口・十三・大阪梅田方面",
  "outboundFull": "西宮北口・神戸三宮・新開地方面",
  "inboundShort": "上り（大阪梅田方面）",
  "outboundShort": "下り（神戸三宮方面）"
},
  stations: HANKYU_KOBE_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_KOBE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
