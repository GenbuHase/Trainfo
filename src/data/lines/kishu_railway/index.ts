import type { LineDefinition } from '../../../types';
import { KISHU_RAILWAY_STATIONS } from './stations';
import { KISHU_RAILWAY_TRAIN_TYPES } from './trainTypes';

export const kishuRailwayLine: LineDefinition = {
  id: 'kishu_railway',
  name: '紀州鉄道線',
  shortName: '紀州鉄道',
  operator: '紀州鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[33.8768,135.143],[33.9176,135.1687]],
  directionNames: {
  "inbound": "御坊方面",
  "outbound": "西御坊方面",
  "inboundFull": "御坊方面",
  "outboundFull": "西御坊方面",
  "inboundShort": "上り（御坊方面）",
  "outboundShort": "下り（西御坊方面）"
},
  stations: KISHU_RAILWAY_STATIONS,
  trackSegments: [],
  trainTypes: KISHU_RAILWAY_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
