import type { LineDefinition } from '../../../types';
import { GAKUNAN_STATIONS } from './stations';
import { GAKUNAN_TRAIN_TYPES } from './trainTypes';

export const gakunanLine: LineDefinition = {
  id: 'gakunan',
  name: '岳南電車岳南線',
  shortName: '岳南線',
  operator: '岳南電車',
  area: 'tokai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[35.1338,138.6797],[35.1759,138.7619]],
  directionNames: {
  "inbound": "吉原方面",
  "outbound": "岳南江尾方面",
  "inboundFull": "上り 吉原方面",
  "outboundFull": "下り 岳南江尾方面",
  "inboundShort": "上り（吉原方面）",
  "outboundShort": "下り（岳南江尾方面）"
},
  stations: GAKUNAN_STATIONS,
  trackSegments: [],
  trainTypes: GAKUNAN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
