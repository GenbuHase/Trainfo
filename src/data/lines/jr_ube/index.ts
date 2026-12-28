import type { LineDefinition } from '../../../types';
import { JR_UBE_STATIONS } from './stations';
import { JR_UBE_TRAIN_TYPES } from './trainTypes';

export const jrUbeLine: LineDefinition = {
  id: 'jr_ube',
  name: 'JR宇部線',
  shortName: '宇部線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#a81e3f',
  accentColor: '#a81e3f',
  defaultCars: 2,
  defaultBounds: [[33.9221,131.2081],[34.1057,131.4109]],
  directionNames: {
  "inbound": "新山口方面",
  "outbound": "宇部新川・宇部方面",
  "inboundFull": "新山口方面",
  "outboundFull": "宇部新川・居能・宇部方面",
  "inboundShort": "上り（新山口方面）",
  "outboundShort": "下り（宇部方面）"
},
  stations: JR_UBE_STATIONS,
  trackSegments: [],
  trainTypes: JR_UBE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
