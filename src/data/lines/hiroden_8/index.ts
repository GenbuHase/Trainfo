import type { LineDefinition } from '../../../types';
import { HIRODEN_8_STATIONS } from './stations';
import { HIRODEN_8_TRAIN_TYPES } from './trainTypes';

export const hiroden8Line: LineDefinition = {
  id: 'hiroden_8',
  name: '広島電鉄8号線',
  shortName: '広電8号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3624,132.4259],[34.4195,132.4605]],
  directionNames: {
  "inbound": "横川駅方面",
  "outbound": "江波方面",
  "inboundFull": "十日市町・横川駅方面",
  "outboundFull": "土橋・江波方面",
  "inboundShort": "上り（横川駅方面）",
  "outboundShort": "下り（江波方面）"
},
  stations: HIRODEN_8_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_8_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
