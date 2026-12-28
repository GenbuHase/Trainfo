import type { LineDefinition } from '../../../types';
import { TKJ_JOHOKU_STATIONS } from './stations';
import { TKJ_JOHOKU_TRAIN_TYPES } from './trainTypes';

export const tkjJohokuLine: LineDefinition = {
  id: 'tkj_johoku',
  name: 'JR東海交通事業城北線',
  shortName: '城北線',
  operator: 'JR東海交通事業',
  area: 'tokai',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[35.1894,136.845],[35.2395,136.9621]],
  directionNames: {
  "inbound": "勝川方面",
  "outbound": "枇杷島方面",
  "inboundFull": "勝川方面",
  "outboundFull": "枇杷島方面",
  "inboundShort": "上り（勝川方面）",
  "outboundShort": "下り（枇杷島方面）"
},
  stations: TKJ_JOHOKU_STATIONS,
  trackSegments: [],
  trainTypes: TKJ_JOHOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
