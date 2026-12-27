import type { LineDefinition } from '../../../types';
import { MEITETSU_TOYOTA_STATIONS } from './stations';
import { MEITETSU_TOYOTA_TRAIN_TYPES } from './trainTypes';

export const meitetsuToyotaLine: LineDefinition = {
  id: 'meitetsu_toyota',
  name: '名鉄豊田線',
  shortName: '豊田線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#009cd2',
  accentColor: '#009cd2',
  defaultCars: 6,
  defaultBounds: [[35.09,137.0071],[35.1376,137.1739]],
  directionNames: {
  "inbound": "赤池・上小田井方面",
  "outbound": "梅坪・豊田市方面",
  "inboundFull": "赤池・伏見・上小田井方面",
  "outboundFull": "梅坪・豊田市方面",
  "inboundShort": "上り（赤池方面）",
  "outboundShort": "下り（梅坪方面）"
},
  stations: MEITETSU_TOYOTA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_TOYOTA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
