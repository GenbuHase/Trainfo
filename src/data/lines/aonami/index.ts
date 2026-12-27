import type { LineDefinition } from '../../../types';
import { AONAMI_STATIONS } from './stations';
import { AONAMI_TRAIN_TYPES } from './trainTypes';

export const aonamiLine: LineDefinition = {
  id: 'aonami',
  name: 'あおなみ線',
  shortName: 'あおなみ線',
  operator: '名古屋臨海高速鉄道',
  area: 'tokai',
  lineColor: '#00418e',
  accentColor: '#00a0e9',
  defaultCars: 4,
  defaultBounds: [[35.0388,136.8391],[35.1806,136.8916]],
  directionNames: {
  "inbound": "名古屋方面",
  "outbound": "金城ふ頭方面",
  "inboundFull": "上り 名古屋方面",
  "outboundFull": "下り 金城ふ頭方面",
  "inboundShort": "上り（名古屋方面）",
  "outboundShort": "下り（金城ふ頭方面）"
},
  stations: AONAMI_STATIONS,
  trackSegments: [],
  trainTypes: AONAMI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
