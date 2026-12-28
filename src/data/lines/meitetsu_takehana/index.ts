import type { LineDefinition } from '../../../types';
import { MEITETSU_TAKEHANA_STATIONS } from './stations';
import { MEITETSU_TAKEHANA_TRAIN_TYPES } from './trainTypes';

export const meitetsuTakehanaLine: LineDefinition = {
  id: 'meitetsu_takehana',
  name: '名鉄竹鼻線',
  shortName: '竹鼻線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#d32f2f',
  accentColor: '#d32f2f',
  defaultCars: 2,
  defaultBounds: [[35.3058,136.6897],[35.3843,136.7743]],
  directionNames: {
  "inbound": "笠松・名鉄岐阜方面",
  "outbound": "江吉良・新羽島方面",
  "inboundFull": "笠松・名鉄岐阜方面",
  "outboundFull": "江吉良・新羽島方面",
  "inboundShort": "上り（笠松方面）",
  "outboundShort": "下り（江吉良方面）"
},
  stations: MEITETSU_TAKEHANA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_TAKEHANA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
