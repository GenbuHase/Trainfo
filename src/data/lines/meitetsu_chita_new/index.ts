import type { LineDefinition } from '../../../types';
import { MEITETSU_CHITA_NEW_STATIONS } from './stations';
import { MEITETSU_CHITA_NEW_TRAIN_TYPES } from './trainTypes';

export const meitetsuChitaNewLine: LineDefinition = {
  id: 'meitetsu_chita_new',
  name: '名鉄知多新線',
  shortName: '知多新線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 4,
  defaultBounds: [[34.7347,136.8507],[34.8386,136.9269]],
  directionNames: {
  "inbound": "富貴・名鉄名古屋方面",
  "outbound": "内海方面",
  "inboundFull": "富貴・太田川・名鉄名古屋方面",
  "outboundFull": "内海方面",
  "inboundShort": "上り（富貴方面）",
  "outboundShort": "下り（内海方面）"
},
  stations: MEITETSU_CHITA_NEW_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_CHITA_NEW_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
