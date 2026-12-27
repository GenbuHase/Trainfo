import type { LineDefinition } from '../../../types';
import { NANKAI_MAIN_STATIONS } from './stations';
import { NANKAI_MAIN_TRAIN_TYPES } from './trainTypes';

export const nankaiMainLine: LineDefinition = {
  id: 'nankai_main',
  name: '南海本線',
  shortName: '南海本線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#003f8e',
  accentColor: '#003f8e',
  defaultCars: 6,
  defaultBounds: [[34.2028,135.1187],[34.6977,135.5303]],
  directionNames: {
  "inbound": "難波方面",
  "outbound": "関西空港・和歌山市方面",
  "inboundFull": "堺・天下茶屋・難波方面",
  "outboundFull": "泉佐野・関西空港・和歌山市方面",
  "inboundShort": "上り（難波方面）",
  "outboundShort": "下り（和歌山市方面）"
},
  stations: NANKAI_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
