import type { LineDefinition } from '../../../types';
import { KINTETSU_KYOTO_STATIONS } from './stations';
import { KINTETSU_KYOTO_TRAIN_TYPES } from './trainTypes';

export const kintetsuKyotoLine: LineDefinition = {
  id: 'kintetsu_kyoto',
  name: '近鉄京都線',
  shortName: '京都線',
  operator: '近畿日本鉄道',
  area: 'kansai',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 6,
  defaultBounds: [[34.6706,135.7424],[35.0081,135.806]],
  directionNames: {
  "inbound": "京都方面",
  "outbound": "大和西大寺方面",
  "inboundFull": "竹田・京都・国際会館方面",
  "outboundFull": "新田辺・大和西大寺・橿原神宮前・近鉄奈良方面",
  "inboundShort": "上り（京都方面）",
  "outboundShort": "下り（大和西大寺方面）"
},
  stations: KINTETSU_KYOTO_STATIONS,
  trackSegments: [],
  trainTypes: KINTETSU_KYOTO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
