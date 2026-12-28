import type { LineDefinition } from '../../../types';
import { KINTETSU_TAWARAMOTO_STATIONS } from './stations';
import { KINTETSU_TAWARAMOTO_TRAIN_TYPES } from './trainTypes';

export const kintetsuTawaramotoLine: LineDefinition = {
  id: 'kintetsu_tawaramoto',
  name: '近鉄田原本線',
  shortName: '田原本線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#16a34a',
  accentColor: '#16a34a',
  defaultCars: 3,
  defaultBounds: [[34.5439,135.6947],[34.6077,135.7995]],
  directionNames: {
  "inbound": "新王寺方面",
  "outbound": "西田原本方面",
  "inboundFull": "新王寺方面",
  "outboundFull": "西田原本方面",
  "inboundShort": "上り（新王寺方面）",
  "outboundShort": "下り（西田原本方面）"
},
  stations: KINTETSU_TAWARAMOTO_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_TAWARAMOTO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
