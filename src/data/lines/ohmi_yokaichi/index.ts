import type { LineDefinition } from '../../../types';
import { OHMI_YOKAICHI_STATIONS } from './stations';
import { OHMI_YOKAICHI_TRAIN_TYPES } from './trainTypes';

export const ohmiYokaichiLine: LineDefinition = {
  id: 'ohmi_yokaichi',
  name: '近江鉄道八日市線',
  shortName: '八日市線',
  operator: '近江鉄道',
  area: 'kansai',
  lineColor: '#0068b7',
  accentColor: '#0068b7',
  defaultCars: 2,
  defaultBounds: [[35.0939,136.0928],[35.1323,136.2046]],
  directionNames: {
  "inbound": "八日市方面",
  "outbound": "近江八幡方面",
  "inboundFull": "八日市方面",
  "outboundFull": "近江八幡方面",
  "inboundShort": "上り（八日市方面）",
  "outboundShort": "下り（近江八幡方面）"
},
  stations: OHMI_YOKAICHI_STATIONS,
  trackSegments: [],
  trainTypes: OHMI_YOKAICHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
