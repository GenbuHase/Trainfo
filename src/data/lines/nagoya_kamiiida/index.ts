import type { LineDefinition } from '../../../types';
import { NAGOYA_KAMIIIDA_STATIONS } from './stations';
import { NAGOYA_KAMIIIDA_TRAIN_TYPES } from './trainTypes';

export const nagoyaKamiiidaLine: LineDefinition = {
  id: 'nagoya_kamiiida',
  name: '名古屋市営地下鉄上飯田線',
  shortName: '上飯田線',
  operator: '名古屋市交通局',
  area: 'tokai',
  lineColor: '#f38ca7',
  accentColor: '#f38ca7',
  defaultCars: 4,
  defaultBounds: [[35.1861,136.9197],[35.2136,136.9398]],
  directionNames: {
  "inbound": "平安通方面",
  "outbound": "上飯田・犬山方面",
  "inboundFull": "平安通方面",
  "outboundFull": "上飯田・小牧・犬山方面",
  "inboundShort": "上り（平安通方面）",
  "outboundShort": "下り（上飯田方面）"
},
  stations: NAGOYA_KAMIIIDA_STATIONS,
  trackSegments: [],
  trainTypes: NAGOYA_KAMIIIDA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
