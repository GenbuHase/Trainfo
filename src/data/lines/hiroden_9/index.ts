import type { LineDefinition } from '../../../types';
import { HIRODEN_9_STATIONS } from './stations';
import { HIRODEN_9_TRAIN_TYPES } from './trainTypes';

export const hiroden9Line: LineDefinition = {
  id: 'hiroden_9',
  name: '広島電鉄9号線',
  shortName: '広電9号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3842,132.4536],[34.4142,132.476]],
  directionNames: {
  "inbound": "白島方面",
  "outbound": "八丁堀・江波方面",
  "inboundFull": "八丁堀・白島方面",
  "outboundFull": "八丁堀・江波方面",
  "inboundShort": "上り（白島方面）",
  "outboundShort": "下り（八丁堀方面）"
},
  stations: HIRODEN_9_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_9_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
