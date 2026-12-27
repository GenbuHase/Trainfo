import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_IMAZATOSUJI_STATIONS } from './stations';
import { OSAKA_METRO_IMAZATOSUJI_TRAIN_TYPES } from './trainTypes';

export const osakaMetroImazatosujiLine: LineDefinition = {
  id: 'osaka_metro_imazatosuji',
  name: 'Osaka Metro今里筋線',
  shortName: '今里筋線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#ee7b1a',
  accentColor: '#ee7b1a',
  defaultCars: 4,
  defaultBounds: [[34.6596,135.533],[34.77,135.5708]],
  directionNames: {
  "inbound": "井高野方面",
  "outbound": "今里方面",
  "inboundFull": "蒲生四丁目・太子橋今市・井高野方面",
  "outboundFull": "緑橋・今里方面",
  "inboundShort": "上り（井高野方面）",
  "outboundShort": "下り（今里方面）"
},
  stations: OSAKA_METRO_IMAZATOSUJI_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_IMAZATOSUJI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
