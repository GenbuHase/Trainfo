import type { LineDefinition } from '../../../types';
import { NANKAI_KADA_STATIONS } from './stations';
import { NANKAI_KADA_TRAIN_TYPES } from './trainTypes';

export const nankaiKadaLine: LineDefinition = {
  id: 'nankai_kada',
  name: '南海加太線',
  shortName: '加太線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 2,
  defaultBounds: [[34.2379,135.0706],[34.2851,135.1756]],
  directionNames: {
  "inbound": "和歌山市方面",
  "outbound": "加太方面",
  "inboundFull": "紀ノ川・和歌山市方面",
  "outboundFull": "加太方面",
  "inboundShort": "上り（和歌山市方面）",
  "outboundShort": "下り（加太方面）"
},
  stations: NANKAI_KADA_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_KADA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
