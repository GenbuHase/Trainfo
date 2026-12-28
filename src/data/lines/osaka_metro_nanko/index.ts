import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_NANKO_STATIONS } from './stations';
import { OSAKA_METRO_NANKO_TRAIN_TYPES } from './trainTypes';

export const osakaMetroNankoLine: LineDefinition = {
  id: 'osaka_metro_nanko',
  name: 'Osaka Metroニュートラム',
  shortName: 'ニュートラム',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#00a0de',
  accentColor: '#00a0de',
  defaultCars: 4,
  defaultBounds: [[34.5991,135.4022],[34.6526,135.4823]],
  directionNames: {
  "inbound": "コスモスクエア方面",
  "outbound": "住之江公園方面",
  "inboundFull": "中ふ頭・コスモスクエア方面",
  "outboundFull": "フェリーターミナル・住之江公園方面",
  "inboundShort": "上り（コスモスクエア方面）",
  "outboundShort": "下り（住之江公園方面）"
},
  stations: OSAKA_METRO_NANKO_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_NANKO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
