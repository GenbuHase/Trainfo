import type { LineDefinition } from '../../../types';
import { JR_HANWA_HAGOROMO_STATIONS } from './stations';
import { JR_HANWA_HAGOROMO_TRAIN_TYPES } from './trainTypes';

export const jrHanwaHagoromoLine: LineDefinition = {
  id: 'jr_hanwa_hagoromo',
  name: 'JR羽衣線',
  shortName: '羽衣線',
  operator: 'JR西日本',
  area: 'kansai',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 4,
  defaultBounds: [[34.5219,135.4326],[34.5452,135.4688]],
  directionNames: {
  "inbound": "鳳方面",
  "outbound": "東羽衣方面",
  "inboundFull": "上り 鳳方面",
  "outboundFull": "下り 東羽衣方面",
  "inboundShort": "上り（鳳方面）",
  "outboundShort": "下り（東羽衣方面）"
},
  stations: JR_HANWA_HAGOROMO_STATIONS,
  trackSegments: [],
  trainTypes: JR_HANWA_HAGOROMO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
