import type { LineDefinition } from '../../../types';
import { JR_FUKUEN_STATIONS } from './stations';
import { JR_FUKUEN_TRAIN_TYPES } from './trainTypes';

export const jrFukuenLine: LineDefinition = {
  id: 'jr_fukuen',
  name: 'JR福塩線',
  shortName: '福塩線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#6f42c1',
  accentColor: '#6f42c1',
  defaultCars: 2,
  defaultBounds: [[34.4665,132.8759],[34.7971,133.4159]],
  directionNames: {
  "inbound": "福山方面",
  "outbound": "府中・塩町・三次方面",
  "inboundFull": "福山方面",
  "outboundFull": "神辺・府中・塩町・三次方面",
  "inboundShort": "上り（福山方面）",
  "outboundShort": "下り（塩町方面）"
},
  stations: JR_FUKUEN_STATIONS,
  trackSegments: [],
  trainTypes: JR_FUKUEN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
