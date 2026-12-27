import type { LineDefinition } from '../../../types';
import { MIZUSHIMA_RINKAI_STATIONS } from './stations';
import { MIZUSHIMA_RINKAI_TRAIN_TYPES } from './trainTypes';

export const mizushimaRinkaiLine: LineDefinition = {
  id: 'mizushima_rinkai',
  name: '水島臨海鉄道水島本線',
  shortName: '水島本線',
  operator: '水島臨海鉄道',
  area: 'chugoku',
  lineColor: '#005bac',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[34.5129,133.7231],[34.611,133.7749]],
  directionNames: {
  "inbound": "倉敷市方面",
  "outbound": "水島・三菱自工前方面",
  "inboundFull": "倉敷市方面",
  "outboundFull": "水島・三菱自工前方面",
  "inboundShort": "上り（倉敷市方面）",
  "outboundShort": "下り（三菱自工前方面）"
},
  stations: MIZUSHIMA_RINKAI_STATIONS,
  trackSegments: [],
  trainTypes: MIZUSHIMA_RINKAI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
