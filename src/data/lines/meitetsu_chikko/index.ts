import type { LineDefinition } from '../../../types';
import { MEITETSU_CHIKKO_STATIONS } from './stations';
import { MEITETSU_CHIKKO_TRAIN_TYPES } from './trainTypes';

export const meitetsuChikkoLine: LineDefinition = {
  id: 'meitetsu_chikko',
  name: '名鉄築港線',
  shortName: '築港線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 4,
  defaultBounds: [[35.0791,136.8887],[35.1035,136.9228]],
  directionNames: {
  "inbound": "大江方面",
  "outbound": "東名古屋港方面",
  "inboundFull": "大江方面",
  "outboundFull": "東名古屋港方面",
  "inboundShort": "上り（大江方面）",
  "outboundShort": "下り（東名古屋港方面）"
},
  stations: MEITETSU_CHIKKO_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_CHIKKO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
