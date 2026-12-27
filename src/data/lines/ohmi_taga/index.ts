import type { LineDefinition } from '../../../types';
import { OHMI_TAGA_STATIONS } from './stations';
import { OHMI_TAGA_TRAIN_TYPES } from './trainTypes';

export const ohmiTagaLine: LineDefinition = {
  id: 'ohmi_taga',
  name: '近江鉄道多賀線',
  shortName: '多賀線',
  operator: '近江鉄道',
  area: 'kansai',
  lineColor: '#0068b7',
  accentColor: '#0068b7',
  defaultCars: 2,
  defaultBounds: [[35.2164,136.2506],[35.2464,136.2943]],
  directionNames: {
  "inbound": "高宮・彦根方面",
  "outbound": "多賀大社前方面",
  "inboundFull": "高宮・彦根方面",
  "outboundFull": "多賀大社前方面",
  "inboundShort": "上り（高宮方面）",
  "outboundShort": "下り（多賀大社前方面）"
},
  stations: OHMI_TAGA_STATIONS,
  trackSegments: [],
  trainTypes: OHMI_TAGA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
