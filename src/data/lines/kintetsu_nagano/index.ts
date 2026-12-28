import type { LineDefinition } from '../../../types';
import { KINTETSU_NAGANO_STATIONS } from './stations';
import { KINTETSU_NAGANO_TRAIN_TYPES } from './trainTypes';

export const kintetsuNaganoLine: LineDefinition = {
  id: 'kintetsu_nagano',
  name: '近鉄長野線',
  shortName: '長野線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#16a34a',
  accentColor: '#16a34a',
  defaultCars: 4,
  defaultBounds: [[34.4413,135.5633],[34.5642,135.6192]],
  directionNames: {
  "inbound": "古市・大阪阿部野橋方面",
  "outbound": "河内長野方面",
  "inboundFull": "古市・大阪阿部野橋方面",
  "outboundFull": "富田林・河内長野方面",
  "inboundShort": "上り（古市方面）",
  "outboundShort": "下り（河内長野方面）"
},
  stations: KINTETSU_NAGANO_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_NAGANO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
