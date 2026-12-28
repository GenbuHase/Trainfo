import type { LineDefinition } from '../../../types';
import { MEITETSU_NAGOYA_STATIONS } from './stations';
import { MEITETSU_NAGOYA_TRAIN_TYPES } from './trainTypes';

export const meitetsuNagoyaLine: LineDefinition = {
  id: 'meitetsu_nagoya',
  name: '名鉄名古屋本線',
  shortName: '名古屋本線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#d32f2f',
  accentColor: '#d32f2f',
  defaultCars: 6,
  defaultBounds: [[34.7114,136.7104],[35.4633,137.4319]],
  directionNames: {
  "inbound": "豊橋方面",
  "outbound": "名鉄名古屋・名鉄岐阜方面",
  "inboundFull": "上り 知立・東岡崎・豊橋方面",
  "outboundFull": "下り 名鉄名古屋・一宮・名鉄岐阜方面",
  "inboundShort": "上り（豊橋方面）",
  "outboundShort": "下り（名鉄岐阜方面）"
},
  stations: MEITETSU_NAGOYA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_NAGOYA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
