import type { LineDefinition } from '../../../types';
import { KINTETSU_TENRI_STATIONS } from './stations';
import { KINTETSU_TENRI_TRAIN_TYPES } from './trainTypes';

export const kintetsuTenriLine: LineDefinition = {
  id: 'kintetsu_tenri',
  name: '近鉄天理線',
  shortName: '天理線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 4,
  defaultBounds: [[34.5911,135.7733],[34.6165,135.8398]],
  directionNames: {
  "inbound": "平端・大和西大寺・京都方面",
  "outbound": "天理方面",
  "inboundFull": "平端・大和西大寺・京都方面",
  "outboundFull": "天理方面",
  "inboundShort": "上り（平端方面）",
  "outboundShort": "下り（天理方面）"
},
  stations: KINTETSU_TENRI_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_TENRI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
