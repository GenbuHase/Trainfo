import type { LineDefinition } from '../../../types';
import { KINTETSU_NAMBA_STATIONS } from './stations';
import { KINTETSU_NAMBA_TRAIN_TYPES } from './trainTypes';

export const kintetsuNambaLine: LineDefinition = {
  id: 'kintetsu_namba',
  name: '近鉄難波線',
  shortName: '難波線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#c8102e',
  accentColor: '#c8102e',
  defaultCars: 6,
  defaultBounds: [[34.6556,135.4878],[34.6772,135.5303]],
  directionNames: {
  "inbound": "大阪難波・神戸三宮方面",
  "outbound": "大阪上本町・近鉄奈良方面",
  "inboundFull": "大阪難波・尼崎・神戸三宮方面",
  "outboundFull": "大阪上本町・布施・近鉄奈良・伊勢中川方面",
  "inboundShort": "上り（大阪難波方面）",
  "outboundShort": "下り（大阪上本町方面）"
},
  stations: KINTETSU_NAMBA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_NAMBA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
