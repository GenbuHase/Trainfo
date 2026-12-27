import type { LineDefinition } from '../../../types';
import { RANDEN_ARASHIYAMA_STATIONS } from './stations';
import { RANDEN_ARASHIYAMA_TRAIN_TYPES } from './trainTypes';

export const randenArashiyamaLine: LineDefinition = {
  id: 'randen_arashiyama',
  name: '嵐電嵐山本線',
  shortName: '嵐山本線',
  operator: '京福電気鉄道',
  area: 'kansai',
  lineColor: '#6f2c91',
  accentColor: '#6f2c91',
  defaultCars: 1,
  defaultBounds: [[34.9933,135.668],[35.027,135.7585]],
  directionNames: {
  "inbound": "四条大宮方面",
  "outbound": "嵐山方面",
  "inboundFull": "帷子ノ辻・四条大宮方面",
  "outboundFull": "帷子ノ辻・嵐山方面",
  "inboundShort": "上り（四条大宮方面）",
  "outboundShort": "下り（嵐山方面）"
},
  stations: RANDEN_ARASHIYAMA_STATIONS,
  trackSegments: [],
  trainTypes: RANDEN_ARASHIYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
