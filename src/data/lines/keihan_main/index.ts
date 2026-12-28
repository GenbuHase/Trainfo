import type { LineDefinition } from '../../../types';
import { KEIHAN_MAIN_STATIONS } from './stations';
import { KEIHAN_MAIN_TRAIN_TYPES } from './trainTypes';

export const keihanMainLine: LineDefinition = {
  id: 'keihan_main',
  name: '京阪本線',
  shortName: '京阪本線',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 7,
  defaultBounds: [[34.6648,135.4796],[35.0345,135.794]],
  directionNames: {
  "inbound": "淀屋橋方面",
  "outbound": "枚方市・三条・出町柳方面",
  "inboundFull": "京橋・天満橋・淀屋橋・中之島方面",
  "outboundFull": "枚方市・中書島・三条・出町柳方面",
  "inboundShort": "上り（淀屋橋方面）",
  "outboundShort": "下り（三条方面）"
},
  stations: KEIHAN_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
