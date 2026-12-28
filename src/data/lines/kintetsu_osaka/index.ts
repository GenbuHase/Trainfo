import type { LineDefinition } from '../../../types';
import { KINTETSU_OSAKA_STATIONS } from './stations';
import { KINTETSU_OSAKA_TRAIN_TYPES } from './trainTypes';

export const kintetsuOsakaLine: LineDefinition = {
  id: 'kintetsu_osaka',
  name: '近鉄大阪線',
  shortName: '大阪線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#005bac',
  accentColor: '#005bac',
  defaultCars: 6,
  defaultBounds: [[34.4988,135.4437],[34.6963,136.5546]],
  directionNames: {
  "inbound": "大阪上本町方面",
  "outbound": "大和八木・名張・伊勢中川方面",
  "inboundFull": "布施・鶴橋・大阪上本町方面",
  "outboundFull": "大和八木・榛原・名張・伊勢中川方面",
  "inboundShort": "上り（大阪上本町方面）",
  "outboundShort": "下り（伊勢中川方面）"
},
  stations: KINTETSU_OSAKA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_OSAKA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
