import type { LineDefinition } from '../../../types';
import { MEITETSU_HIROMI_STATIONS } from './stations';
import { MEITETSU_HIROMI_TRAIN_TYPES } from './trainTypes';

export const meitetsuHiromiLine: LineDefinition = {
  id: 'meitetsu_hiromi',
  name: '名鉄広見線',
  shortName: '広見線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 2,
  defaultBounds: [[35.3694,136.9312],[35.4444,137.1425]],
  directionNames: {
  "inbound": "犬山・名鉄名古屋方面",
  "outbound": "新可児・御嵩方面",
  "inboundFull": "犬山・名鉄名古屋方面",
  "outboundFull": "新可児・御嵩方面",
  "inboundShort": "上り（犬山方面）",
  "outboundShort": "下り（御嵩方面）"
},
  stations: MEITETSU_HIROMI_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_HIROMI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
