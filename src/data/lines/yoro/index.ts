import type { LineDefinition } from '../../../types';
import { YORO_STATIONS } from './stations';
import { YORO_TRAIN_TYPES } from './trainTypes';

export const yoroLine: LineDefinition = {
  id: 'yoro',
  name: '養老鉄道養老線',
  shortName: '養老線',
  operator: '養老鉄道',
  area: 'tokai',
  lineColor: '#2e7d32',
  accentColor: '#8d5025',
  defaultCars: 2,
  defaultBounds: [[35.0349,136.5466],[35.5026,136.694]],
  directionNames: {
  "inbound": "桑名方面",
  "outbound": "大垣・揖斐方面",
  "inboundFull": "下り 桑名方面",
  "outboundFull": "上り 大垣・揖斐方面",
  "inboundShort": "上り（桑名方面）",
  "outboundShort": "下り（揖斐方面）"
},
  stations: YORO_STATIONS,
  trackSegments: [],
  trainTypes: YORO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
