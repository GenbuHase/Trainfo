import type { LineDefinition } from '../../../types';
import { JR_SETO_OHASHI_STATIONS } from './stations';
import { JR_SETO_OHASHI_TRAIN_TYPES } from './trainTypes';

export const jrSetoOhashiLine: LineDefinition = {
  id: 'jr_seto_ohashi',
  name: 'JR本四備讃線（瀬戸大橋線）',
  shortName: '瀬戸大橋線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#0072bc',
  accentColor: '#0072bc',
  defaultCars: 5,
  defaultBounds: [[34.2848,133.7886],[34.5988,134.0651]],
  directionNames: {
  "inbound": "茶屋町・岡山方面",
  "outbound": "児島・坂出・高松方面",
  "inboundFull": "茶屋町・岡山方面",
  "outboundFull": "児島・宇多津・坂出・高松方面",
  "inboundShort": "上り（岡山方面）",
  "outboundShort": "下り（高松方面）"
},
  stations: JR_SETO_OHASHI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SETO_OHASHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
