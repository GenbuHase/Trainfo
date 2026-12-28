import type { LineDefinition } from '../../../types';
import { OKADEN_HIGASHIYAMA_STATIONS } from './stations';
import { OKADEN_HIGASHIYAMA_TRAIN_TYPES } from './trainTypes';

export const okadenHigashiyamaLine: LineDefinition = {
  id: 'okaden_higashiyama',
  name: '岡山電気軌道東山本線',
  shortName: '東山本線',
  operator: '岡山電気軌道',
  area: 'chugoku',
  lineColor: '#0073bc',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[34.6462,133.9105],[34.6757,133.9527]],
  directionNames: {
  "inbound": "岡山駅前方面",
  "outbound": "東山・おかでんミュージアム駅方面",
  "inboundFull": "岡山駅前方面",
  "outboundFull": "城下・東山・おかでんミュージアム駅方面",
  "inboundShort": "上り（岡山駅前方面）",
  "outboundShort": "下り（東山方面）"
},
  stations: OKADEN_HIGASHIYAMA_STATIONS,
  trackSegments: [],
  trainTypes: OKADEN_HIGASHIYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
