import type { LineDefinition } from '../../../types';
import { KYOTO_KARASUMA_STATIONS } from './stations';
import { KYOTO_KARASUMA_TRAIN_TYPES } from './trainTypes';

export const kyotoKarasumaLine: LineDefinition = {
  id: 'kyoto_karasuma',
  name: '京都市営地下鉄烏丸線',
  shortName: '烏丸線',
  operator: '京都市交通局',
  area: 'kansai',
  lineColor: '#31a354',
  accentColor: '#31a354',
  defaultCars: 6,
  defaultBounds: [[34.9463,135.7461],[35.0729,135.7951]],
  directionNames: {
  "inbound": "国際会館方面",
  "outbound": "竹田・近鉄奈良方面",
  "inboundFull": "四条・烏丸御池・国際会館方面",
  "outboundFull": "京都・竹田・新田辺・近鉄奈良方面",
  "inboundShort": "上り（国際会館方面）",
  "outboundShort": "下り（竹田方面）"
},
  stations: KYOTO_KARASUMA_STATIONS,
  trackSegments: [],
  trainTypes: KYOTO_KARASUMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
