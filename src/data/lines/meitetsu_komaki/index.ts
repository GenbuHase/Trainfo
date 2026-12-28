import type { LineDefinition } from '../../../types';
import { MEITETSU_KOMAKI_STATIONS } from './stations';
import { MEITETSU_KOMAKI_TRAIN_TYPES } from './trainTypes';

export const meitetsuKomakiLine: LineDefinition = {
  id: 'meitetsu_komaki',
  name: '名鉄小牧線',
  shortName: '小牧線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#f38ca7',
  accentColor: '#f38ca7',
  defaultCars: 4,
  defaultBounds: [[35.1895,136.9176],[35.3944,136.9625]],
  directionNames: {
  "inbound": "上飯田・平安通方面",
  "outbound": "小牧・犬山方面",
  "inboundFull": "上飯田・平安通方面",
  "outboundFull": "小牧・犬山方面",
  "inboundShort": "上り（上飯田方面）",
  "outboundShort": "下り（犬山方面）"
},
  stations: MEITETSU_KOMAKI_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_KOMAKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
