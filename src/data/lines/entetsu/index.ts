import type { LineDefinition } from '../../../types';
import { ENTETSU_STATIONS } from './stations';
import { ENTETSU_TRAIN_TYPES } from './trainTypes';

export const entetsuLine: LineDefinition = {
  id: 'entetsu',
  name: '遠州鉄道鉄道線',
  shortName: '遠州鉄道線',
  operator: '遠州鉄道',
  area: 'tokai',
  lineColor: '#d32f2f',
  accentColor: '#d32f2f',
  defaultCars: 2,
  defaultBounds: [[34.6922,137.7225],[34.858,137.8179]],
  directionNames: {
  "inbound": "新浜松方面",
  "outbound": "西鹿島方面",
  "inboundFull": "上り 新浜松方面",
  "outboundFull": "下り 西鹿島方面",
  "inboundShort": "上り（新浜松方面）",
  "outboundShort": "下り（西鹿島方面）"
},
  stations: ENTETSU_STATIONS,
  trackSegments: [],
  trainTypes: ENTETSU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
