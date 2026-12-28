import type { LineDefinition } from '../../../types';
import { MEITETSU_BISAI_STATIONS } from './stations';
import { MEITETSU_BISAI_TRAIN_TYPES } from './trainTypes';

export const meitetsuBisaiLine: LineDefinition = {
  id: 'meitetsu_bisai',
  name: '名鉄尾西線',
  shortName: '尾西線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[35.0965,136.7014],[35.3528,136.8067]],
  directionNames: {
  "inbound": "弥富・津島方面",
  "outbound": "名鉄一宮・玉ノ井方面",
  "inboundFull": "津島・弥富方面",
  "outboundFull": "名鉄一宮・玉ノ井方面",
  "inboundShort": "上り（弥富方面）",
  "outboundShort": "下り（玉ノ井方面）"
},
  stations: MEITETSU_BISAI_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_BISAI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
