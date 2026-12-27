import type { LineDefinition } from '../../../types';
import { KINTETSU_SUZUKA_STATIONS } from './stations';
import { KINTETSU_SUZUKA_TRAIN_TYPES } from './trainTypes';

export const kintetsuSuzukaLine: LineDefinition = {
  id: 'kintetsu_suzuka',
  name: '近鉄鈴鹿線',
  shortName: '鈴鹿線',
  operator: '近畿日本鉄道',
  area: 'tokai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 3,
  defaultBounds: [[34.8596,136.5319],[34.8941,136.6269]],
  directionNames: {
  "inbound": "伊勢若松方面",
  "outbound": "平田町方面",
  "inboundFull": "伊勢若松・近鉄四日市方面",
  "outboundFull": "鈴鹿市・平田町方面",
  "inboundShort": "上り（伊勢若松方面）",
  "outboundShort": "下り（平田町方面）"
},
  stations: KINTETSU_SUZUKA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_SUZUKA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
