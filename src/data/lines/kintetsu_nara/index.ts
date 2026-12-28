import type { LineDefinition } from '../../../types';
import { KINTETSU_NARA_STATIONS } from './stations';
import { KINTETSU_NARA_TRAIN_TYPES } from './trainTypes';

export const kintetsuNaraLine: LineDefinition = {
  id: 'kintetsu_nara',
  name: '近鉄奈良線',
  shortName: '奈良線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#c8102e',
  accentColor: '#c8102e',
  defaultCars: 6,
  defaultBounds: [[34.652,135.5424],[34.708,135.8497]],
  directionNames: {
  "inbound": "布施・大阪難波方面",
  "outbound": "生駒・近鉄奈良方面",
  "inboundFull": "布施・大阪上本町・大阪難波・神戸三宮方面",
  "outboundFull": "生駒・大和西大寺・近鉄奈良方面",
  "inboundShort": "上り（大阪難波方面）",
  "outboundShort": "下り（近鉄奈良方面）"
},
  stations: KINTETSU_NARA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_NARA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
