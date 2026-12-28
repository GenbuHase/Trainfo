import type { LineDefinition } from '../../../types';
import { KINTETSU_KEIHANNA_STATIONS } from './stations';
import { KINTETSU_KEIHANNA_TRAIN_TYPES } from './trainTypes';

export const kintetsuKeihannaLine: LineDefinition = {
  id: 'kintetsu_keihanna',
  name: '近鉄けいはんな線',
  shortName: 'けいはんな線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#019a66',
  accentColor: '#019a66',
  defaultCars: 6,
  defaultBounds: [[34.6686,135.5782],[34.7366,135.7651]],
  directionNames: {
  "inbound": "長田・コスモスクエア方面",
  "outbound": "生駒・学研奈良登美ヶ丘方面",
  "inboundFull": "長田・本町・コスモスクエア・夢洲方面",
  "outboundFull": "生駒・学研奈良登美ヶ丘方面",
  "inboundShort": "上り（長田方面）",
  "outboundShort": "下り（学研奈良登美ヶ丘方面）"
},
  stations: KINTETSU_KEIHANNA_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_KEIHANNA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
