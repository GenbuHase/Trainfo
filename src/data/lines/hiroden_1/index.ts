import type { LineDefinition } from '../../../types';
import { HIRODEN_1_STATIONS } from './stations';
import { HIRODEN_1_TRAIN_TYPES } from './trainTypes';

export const hiroden1Line: LineDefinition = {
  id: 'hiroden_1',
  name: '広島電鉄1号線',
  shortName: '広電1号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3428,132.4443],[34.4068,132.4852]],
  directionNames: {
  "inbound": "広島駅方面",
  "outbound": "紙屋町東・広島港方面",
  "inboundFull": "紙屋町東・広島駅方面",
  "outboundFull": "市役所前・宇品・広島港方面",
  "inboundShort": "上り（広島駅方面）",
  "outboundShort": "下り（広島港方面）"
},
  stations: HIRODEN_1_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_1_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
