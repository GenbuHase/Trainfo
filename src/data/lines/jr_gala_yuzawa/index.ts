import type { LineDefinition } from '../../../types';
import { JR_GALA_YUZAWA_STATIONS } from './stations';
import { JR_GALA_YUZAWA_TRAIN_TYPES } from './trainTypes';

export const jrGalaYuzawaLine: LineDefinition = {
  id: 'jr_gala_yuzawa',
  name: 'JR上越線（ガーラ湯沢支線）',
  shortName: 'ガーラ湯沢支線',
  operator: 'JR東日本',
  area: 'koshinetsu',
  lineColor: '#f58d79',
  accentColor: '#008000',
  defaultCars: 12,
  defaultBounds: [[36.9259,138.7893],[36.9612,138.8193]],
  directionNames: {
  "inbound": "越後湯沢・東京方面",
  "outbound": "ガーラ湯沢方面",
  "inboundFull": "上り 越後湯沢・高崎・東京方面",
  "outboundFull": "下り ガーラ湯沢方面",
  "inboundShort": "上り（越後湯沢方面）",
  "outboundShort": "下り（ガーラ湯沢方面）"
},
  stations: JR_GALA_YUZAWA_STATIONS,
  trackSegments: [],
  trainTypes: JR_GALA_YUZAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
