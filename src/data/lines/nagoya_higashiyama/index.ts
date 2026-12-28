import type { LineDefinition } from '../../../types';
import { NAGOYA_HIGASHIYAMA_STATIONS } from './stations';
import { NAGOYA_HIGASHIYAMA_TRAIN_TYPES } from './trainTypes';

export const nagoyaHigashiyamaLine: LineDefinition = {
  id: 'nagoya_higashiyama',
  name: '名古屋市営地下鉄東山線',
  shortName: '東山線',
  operator: '名古屋市交通局',
  area: 'tokai',
  lineColor: '#fab123',
  accentColor: '#fab123',
  defaultCars: 6,
  defaultBounds: [[35.1291,136.8398],[35.1924,137.0347]],
  directionNames: {
  "inbound": "高畑方面",
  "outbound": "藤が丘方面",
  "inboundFull": "高畑方面",
  "outboundFull": "栄・本山・藤が丘方面",
  "inboundShort": "上り（高畑方面）",
  "outboundShort": "下り（藤が丘方面）"
},
  stations: NAGOYA_HIGASHIYAMA_STATIONS,
  trackSegments: [],
  trainTypes: NAGOYA_HIGASHIYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
