import type { LineDefinition } from '../../../types';
import { JR_YAMAGUCHI_STATIONS } from './stations';
import { JR_YAMAGUCHI_TRAIN_TYPES } from './trainTypes';

export const jrYamaguchiLine: LineDefinition = {
  id: 'jr_yamaguchi',
  name: 'JR山口線',
  shortName: '山口線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[34.0463,131.3615],[34.725,131.8746]],
  directionNames: {
  "inbound": "新山口方面",
  "outbound": "山口・津和野・益田方面",
  "inboundFull": "新山口方面",
  "outboundFull": "山口・津和野・益田方面",
  "inboundShort": "上り（新山口方面）",
  "outboundShort": "下り（益田方面）"
},
  stations: JR_YAMAGUCHI_STATIONS,
  trackSegments: [],
  trainTypes: JR_YAMAGUCHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
