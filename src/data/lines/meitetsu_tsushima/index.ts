import type { LineDefinition } from '../../../types';
import { MEITETSU_TSUSHIMA_STATIONS } from './stations';
import { MEITETSU_TSUSHIMA_TRAIN_TYPES } from './trainTypes';

export const meitetsuTsushimaLine: LineDefinition = {
  id: 'meitetsu_tsushima',
  name: '名鉄津島線',
  shortName: '津島線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 4,
  defaultBounds: [[35.1682,136.7211],[35.2088,136.8561]],
  directionNames: {
  "inbound": "須ヶ口・名鉄名古屋方面",
  "outbound": "津島・弥富方面",
  "inboundFull": "須ヶ口・名鉄名古屋方面",
  "outboundFull": "津島・佐屋・弥富方面",
  "inboundShort": "上り（須ヶ口方面）",
  "outboundShort": "下り（津島方面）"
},
  stations: MEITETSU_TSUSHIMA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_TSUSHIMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
