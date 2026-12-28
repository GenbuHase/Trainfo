import type { LineDefinition } from '../../../types';
import { RANDEN_KITANO_STATIONS } from './stations';
import { RANDEN_KITANO_TRAIN_TYPES } from './trainTypes';

export const randenKitanoLine: LineDefinition = {
  id: 'randen_kitano',
  name: '嵐電北野線',
  shortName: '北野線',
  operator: '京福電気鉄道',
  area: 'kansai',
  lineColor: '#6f2c91',
  accentColor: '#6f2c91',
  defaultCars: 1,
  defaultBounds: [[35.0052,135.6904],[35.0379,135.7409]],
  directionNames: {
  "inbound": "北野白梅町方面",
  "outbound": "帷子ノ辻・嵐山方面",
  "inboundFull": "北野白梅町方面",
  "outboundFull": "帷子ノ辻・嵐山方面",
  "inboundShort": "上り（北野白梅町方面）",
  "outboundShort": "下り（帷子ノ辻方面）"
},
  stations: RANDEN_KITANO_STATIONS,
  trackSegments: [],
  trainTypes: RANDEN_KITANO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
