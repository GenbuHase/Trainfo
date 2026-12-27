import type { LineDefinition } from '../../../types';
import { KINTETSU_MINAMI_OSAKA_STATIONS } from './stations';
import { KINTETSU_MINAMI_OSAKA_TRAIN_TYPES } from './trainTypes';

export const kintetsuMinamiOsakaLine: LineDefinition = {
  id: 'kintetsu_minami_osaka',
  name: '近鉄南大阪線',
  shortName: '南大阪線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#16a34a',
  accentColor: '#16a34a',
  defaultCars: 6,
  defaultBounds: [[34.4703,135.4931],[34.6583,135.8155]],
  directionNames: {
  "inbound": "大阪阿部野橋方面",
  "outbound": "古市・橿原神宮前方面",
  "inboundFull": "古市・藤井寺・大阪阿部野橋方面",
  "outboundFull": "古市・尺土・橿原神宮前・吉野方面",
  "inboundShort": "上り（大阪阿部野橋方面）",
  "outboundShort": "下り（橿原神宮前方面）"
},
  stations: KINTETSU_MINAMI_OSAKA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_MINAMI_OSAKA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
