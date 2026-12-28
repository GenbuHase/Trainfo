import type { LineDefinition } from '../../../types';
import { JR_KURE_STATIONS } from './stations';
import { JR_KURE_TRAIN_TYPES } from './trainTypes';

export const jrKureLine: LineDefinition = {
  id: 'jr_kure',
  name: 'JR呉線',
  shortName: '呉線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 3,
  defaultBounds: [[34.2074,132.4524],[34.4147,133.1306]],
  directionNames: {
  "inbound": "三原方面",
  "outbound": "広・呉・海田市・広島方面",
  "inboundFull": "竹原・三原方面",
  "outboundFull": "広・呉・海田市・広島方面",
  "inboundShort": "上り（三原方面）",
  "outboundShort": "下り（海田市方面）"
},
  stations: JR_KURE_STATIONS,
  trackSegments: [],
  trainTypes: JR_KURE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
