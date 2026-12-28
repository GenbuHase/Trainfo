import type { LineDefinition } from '../../../types';
import { HIRODEN_2_STATIONS } from './stations';
import { HIRODEN_2_TRAIN_TYPES } from './trainTypes';

export const hiroden2Line: LineDefinition = {
  id: 'hiroden_2',
  name: '広島電鉄2号線',
  shortName: '広電2号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3018,132.2913],[34.4073,132.4888]],
  directionNames: {
  "inbound": "広島駅方面",
  "outbound": "広電西広島・広電宮島口方面",
  "inboundFull": "十日市町・紙屋町・広島駅方面",
  "outboundFull": "広電西広島・広電廿日市・広電宮島口方面",
  "inboundShort": "上り（広島駅方面）",
  "outboundShort": "下り（広電宮島口方面）"
},
  stations: HIRODEN_2_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_2_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
