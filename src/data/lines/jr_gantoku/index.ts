import type { LineDefinition } from '../../../types';
import { JR_GANTOKU_STATIONS } from './stations';
import { JR_GANTOKU_TRAIN_TYPES } from './trainTypes';

export const jrGantokuLine: LineDefinition = {
  id: 'jr_gantoku',
  name: 'JR岩徳線',
  shortName: '岩徳線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#00a960',
  accentColor: '#00a960',
  defaultCars: 1,
  defaultBounds: [[34.0177,131.7973],[34.1832,132.257]],
  directionNames: {
  "inbound": "岩国方面",
  "outbound": "櫛ケ浜・徳山方面",
  "inboundFull": "岩国方面",
  "outboundFull": "周防高森・櫛ケ浜・徳山方面",
  "inboundShort": "上り（岩国方面）",
  "outboundShort": "下り（櫛ケ浜方面）"
},
  stations: JR_GANTOKU_STATIONS,
  trackSegments: [],
  trainTypes: JR_GANTOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
