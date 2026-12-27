import type { LineDefinition } from '../../../types';
import { KINTETSU_NAGOYA_STATIONS } from './stations';
import { KINTETSU_NAGOYA_TRAIN_TYPES } from './trainTypes';

export const kintetsuNagoyaLine: LineDefinition = {
  id: 'kintetsu_nagoya',
  name: '近鉄名古屋線',
  shortName: '近鉄名古屋線',
  operator: '近畿日本鉄道',
  area: 'tokai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 6,
  defaultBounds: [[34.5925,136.4449],[35.2126,136.9162]],
  directionNames: {
  "inbound": "近鉄名古屋方面",
  "outbound": "近鉄四日市・津・伊勢中川方面",
  "inboundFull": "桑名・近鉄名古屋方面",
  "outboundFull": "近鉄四日市・津・伊勢中川・宇治山田方面",
  "inboundShort": "上り（近鉄名古屋方面）",
  "outboundShort": "下り（伊勢中川方面）"
},
  stations: KINTETSU_NAGOYA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_NAGOYA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
