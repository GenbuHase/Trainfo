import type { LineDefinition } from '../../../types';
import { TOYAMA_CHITETSU_LOOP_STATIONS } from './stations';
import { TOYAMA_CHITETSU_LOOP_TRAIN_TYPES } from './trainTypes';

export const toyamaChitetsuLoopLine: LineDefinition = {
  id: 'toyama_chitetsu_loop',
  name: '富山地方鉄道富山都心線（環状線）',
  shortName: '富山環状線',
  operator: '富山地方鉄道',
  area: 'hokuriku',
  lineColor: '#00a0e9',
  accentColor: '#0073bc',
  defaultCars: 1,
  defaultBounds: [[36.6789,137.1989],[36.7116,137.2261]],
  directionNames: {
  "inbound": "環状線（内回り）",
  "outbound": "環状線（富山駅・丸の内・グランドプラザ前方面）",
  "inboundFull": "環状線（富山駅・丸の内・西町方面）",
  "outboundFull": "環状線（富山駅・丸の内・大手モール・グランドプラザ前方面）",
  "inboundShort": "環状線",
  "outboundShort": "環状線"
},
  stations: TOYAMA_CHITETSU_LOOP_STATIONS,
  trackSegments: [],
  trainTypes: TOYAMA_CHITETSU_LOOP_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
