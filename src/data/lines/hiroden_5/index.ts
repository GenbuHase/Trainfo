import type { LineDefinition } from '../../../types';
import { HIRODEN_5_STATIONS } from './stations';
import { HIRODEN_5_TRAIN_TYPES } from './trainTypes';

export const hiroden5Line: LineDefinition = {
  id: 'hiroden_5',
  name: '広島電鉄5号線',
  shortName: '広電5号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3428,132.4452],[34.4068,132.4852]],
  directionNames: {
  "inbound": "広島駅方面",
  "outbound": "比治山下・広島港方面",
  "inboundFull": "比治山下・広島駅方面",
  "outboundFull": "比治山下・皆実町六丁目・広島港方面",
  "inboundShort": "上り（広島駅方面）",
  "outboundShort": "下り（広島港方面）"
},
  stations: HIRODEN_5_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_5_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
