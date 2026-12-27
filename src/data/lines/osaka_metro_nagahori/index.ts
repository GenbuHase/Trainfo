import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_NAGAHORI_STATIONS } from './stations';
import { OSAKA_METRO_NAGAHORI_TRAIN_TYPES } from './trainTypes';

export const osakaMetroNagahoriLine: LineDefinition = {
  id: 'osaka_metro_nagahori',
  name: 'Osaka Metro長堀鶴見緑地線',
  shortName: '長堀鶴見緑地線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#a9cc51',
  accentColor: '#a9cc51',
  defaultCars: 4,
  defaultBounds: [[34.6555,135.4686],[34.7271,135.6031]],
  directionNames: {
  "inbound": "大正方面",
  "outbound": "門真南方面",
  "inboundFull": "心斎橋・大正方面",
  "outboundFull": "京橋・門真南方面",
  "inboundShort": "上り（大正方面）",
  "outboundShort": "下り（門真南方面）"
},
  stations: OSAKA_METRO_NAGAHORI_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_NAGAHORI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
