import type { LineDefinition } from '../../../types';
import { KOBE_SEISHIN_YAMATE_STATIONS } from './stations';
import { KOBE_SEISHIN_YAMATE_TRAIN_TYPES } from './trainTypes';

export const kobeSeishinYamateLine: LineDefinition = {
  id: 'kobe_seishin_yamate',
  name: '神戸市営地下鉄西神・山手線',
  shortName: '西神・山手線',
  operator: '神戸市交通局',
  area: 'kansai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 6,
  defaultBounds: [[34.6484,135.0031],[34.7294,135.2099]],
  directionNames: {
  "inbound": "新神戸・谷上方面",
  "outbound": "西神中央方面",
  "inboundFull": "三宮・新神戸・谷上方面",
  "outboundFull": "新長田・名谷・西神中央方面",
  "inboundShort": "上り（新神戸方面）",
  "outboundShort": "下り（西神中央方面）"
},
  stations: KOBE_SEISHIN_YAMATE_STATIONS,
  trackSegments: [],
  trainTypes: KOBE_SEISHIN_YAMATE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
