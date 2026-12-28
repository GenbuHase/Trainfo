import type { LineDefinition } from '../../../types';
import { KINTETSU_DOMYOJI_STATIONS } from './stations';
import { KINTETSU_DOMYOJI_TRAIN_TYPES } from './trainTypes';

export const kintetsuDomyojiLine: LineDefinition = {
  id: 'kintetsu_domyoji',
  name: '近鉄道明寺線',
  shortName: '道明寺線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#16a34a',
  accentColor: '#16a34a',
  defaultCars: 2,
  defaultBounds: [[34.5584,135.6104],[34.5963,135.6349]],
  directionNames: {
  "inbound": "道明寺方面",
  "outbound": "柏原方面",
  "inboundFull": "道明寺方面",
  "outboundFull": "柏原方面",
  "inboundShort": "上り（道明寺方面）",
  "outboundShort": "下り（柏原方面）"
},
  stations: KINTETSU_DOMYOJI_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_DOMYOJI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
