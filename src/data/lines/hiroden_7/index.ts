import type { LineDefinition } from '../../../types';
import { HIRODEN_7_STATIONS } from './stations';
import { HIRODEN_7_TRAIN_TYPES } from './trainTypes';

export const hiroden7Line: LineDefinition = {
  id: 'hiroden_7',
  name: '広島電鉄7号線',
  shortName: '広電7号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3428,132.4372],[34.4195,132.4748]],
  directionNames: {
  "inbound": "横川駅方面",
  "outbound": "広島港方面",
  "inboundFull": "十日市町・横川駅方面",
  "outboundFull": "紙屋町西・市役所前・広島港方面",
  "inboundShort": "上り（横川駅方面）",
  "outboundShort": "下り（広島港方面）"
},
  stations: HIRODEN_7_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_7_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
