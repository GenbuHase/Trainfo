import type { LineDefinition } from '../../../types';
import { KINTETSU_YAMADA_STATIONS } from './stations';
import { KINTETSU_YAMADA_TRAIN_TYPES } from './trainTypes';

export const kintetsuYamadaLine: LineDefinition = {
  id: 'kintetsu_yamada',
  name: '近鉄山田線',
  shortName: '山田線',
  operator: '近畿日本鉄道',
  area: 'tokai',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 6,
  defaultBounds: [[34.4765,136.4592],[34.647,136.7327]],
  directionNames: {
  "inbound": "伊勢中川方面",
  "outbound": "伊勢市・宇治山田方面",
  "inboundFull": "伊勢中川・近鉄名古屋・大阪上本町方面",
  "outboundFull": "松阪・伊勢市・宇治山田・鳥羽・賢島方面",
  "inboundShort": "上り（伊勢中川方面）",
  "outboundShort": "下り（宇治山田方面）"
},
  stations: KINTETSU_YAMADA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_YAMADA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
