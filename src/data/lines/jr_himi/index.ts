import type { LineDefinition } from '../../../types';
import { JR_HIMI_STATIONS } from './stations';
import { JR_HIMI_TRAIN_TYPES } from './trainTypes';

export const jrHimiLine: LineDefinition = {
  id: 'jr_himi',
  name: 'JR氷見線',
  shortName: '氷見線',
  operator: 'JR西日本',
  area: 'hokuriku',
  lineColor: '#e85a00',
  accentColor: '#e85a00',
  defaultCars: 2,
  defaultBounds: [[36.7314,136.9809],[36.8594,137.0683]],
  directionNames: {
  "inbound": "高岡方面",
  "outbound": "氷見方面",
  "inboundFull": "上り 高岡方面",
  "outboundFull": "下り 伏木・氷見方面",
  "inboundShort": "上り（高岡方面）",
  "outboundShort": "下り（氷見方面）"
},
  stations: JR_HIMI_STATIONS,
  trackSegments: [],
  trainTypes: JR_HIMI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
