import type { LineDefinition } from '../../../types';
import { JR_UNO_STATIONS } from './stations';
import { JR_UNO_TRAIN_TYPES } from './trainTypes';

export const jrUnoLine: LineDefinition = {
  id: 'jr_uno',
  name: 'JR宇野線',
  shortName: '宇野線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 3,
  defaultBounds: [[34.4812,133.8156],[34.6805,133.9642]],
  directionNames: {
  "inbound": "岡山方面",
  "outbound": "茶屋町・宇野方面",
  "inboundFull": "岡山方面",
  "outboundFull": "茶屋町・宇野・児島・高松方面",
  "inboundShort": "上り（岡山方面）",
  "outboundShort": "下り（宇野方面）"
},
  stations: JR_UNO_STATIONS,
  trackSegments: [],
  trainTypes: JR_UNO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
