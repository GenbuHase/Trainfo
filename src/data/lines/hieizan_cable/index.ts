import type { LineDefinition } from '../../../types';
import { HIEIZAN_CABLE_STATIONS } from './stations';
import { HIEIZAN_CABLE_TRAIN_TYPES } from './trainTypes';

export const hieizanCableLine: LineDefinition = {
  id: 'hieizan_cable',
  name: '坂本ケーブル',
  shortName: '坂本ケーブル',
  operator: '比叡山鉄道',
  area: 'kansai',
  lineColor: '#8d5025',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[35.0565,135.8339],[35.0796,135.8738]],
  directionNames: {
  "inbound": "ケーブル坂本方面",
  "outbound": "ケーブル延暦寺方面",
  "inboundFull": "下り ケーブル坂本方面",
  "outboundFull": "上り ケーブル延暦寺方面",
  "inboundShort": "上り（ケーブル坂本方面）",
  "outboundShort": "下り（ケーブル延暦寺方面）"
},
  stations: HIEIZAN_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: HIEIZAN_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
