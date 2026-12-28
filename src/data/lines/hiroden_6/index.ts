import type { LineDefinition } from '../../../types';
import { HIRODEN_6_STATIONS } from './stations';
import { HIRODEN_6_TRAIN_TYPES } from './trainTypes';

export const hiroden6Line: LineDefinition = {
  id: 'hiroden_6',
  name: '広島電鉄6号線',
  shortName: '広電6号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3624,132.4259],[34.4073,132.4852]],
  directionNames: {
  "inbound": "広島駅方面",
  "outbound": "江波方面",
  "inboundFull": "十日市町・紙屋町・広島駅方面",
  "outboundFull": "土橋・江波方面",
  "inboundShort": "上り（広島駅方面）",
  "outboundShort": "下り（江波方面）"
},
  stations: HIRODEN_6_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_6_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
