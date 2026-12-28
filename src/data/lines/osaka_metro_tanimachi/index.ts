import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_TANIMACHI_STATIONS } from './stations';
import { OSAKA_METRO_TANIMACHI_TRAIN_TYPES } from './trainTypes';

export const osakaMetroTanimachiLine: LineDefinition = {
  id: 'osaka_metro_tanimachi',
  name: 'Osaka Metro谷町線',
  shortName: '谷町線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#522886',
  accentColor: '#522886',
  defaultCars: 6,
  defaultBounds: [[34.5852,135.4898],[34.7621,135.5925]],
  directionNames: {
  "inbound": "大日方面",
  "outbound": "八尾南方面",
  "inboundFull": "東梅田・都島・大日方面",
  "outboundFull": "天王寺・文の里・八尾南方面",
  "inboundShort": "上り（大日方面）",
  "outboundShort": "下り（八尾南方面）"
},
  stations: OSAKA_METRO_TANIMACHI_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_TANIMACHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
