import type { LineDefinition } from '../../../types';
import { KINTETSU_IKOMA_CABLE_STATIONS } from './stations';
import { KINTETSU_IKOMA_CABLE_TRAIN_TYPES } from './trainTypes';

export const kintetsuIkomaCableLine: LineDefinition = {
  id: 'kintetsu_ikoma_cable',
  name: '近鉄生駒ケーブル',
  shortName: '生駒ケーブル',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[34.6695,135.6705],[34.7023,135.7062]],
  directionNames: {
  "inbound": "鳥居前方面",
  "outbound": "生駒山上方面",
  "inboundFull": "鳥居前方面",
  "outboundFull": "宝山寺・生駒山上方面",
  "inboundShort": "上り（鳥居前方面）",
  "outboundShort": "下り（生駒山上方面）"
},
  stations: KINTETSU_IKOMA_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_IKOMA_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
