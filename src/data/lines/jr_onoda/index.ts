import type { LineDefinition } from '../../../types';
import { JR_ONODA_STATIONS } from './stations';
import { JR_ONODA_TRAIN_TYPES } from './trainTypes';

export const jrOnodaLine: LineDefinition = {
  id: 'jr_onoda',
  name: 'JR小野田線',
  shortName: '小野田線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 1,
  defaultBounds: [[33.9328,131.1633],[34.018,131.238]],
  directionNames: {
  "inbound": "居能・宇部新川方面",
  "outbound": "小野田方面",
  "inboundFull": "居能・宇部新川方面",
  "outboundFull": "小野田港・小野田方面",
  "inboundShort": "上り（居能方面）",
  "outboundShort": "下り（小野田方面）"
},
  stations: JR_ONODA_STATIONS,
  trackSegments: [],
  trainTypes: JR_ONODA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
