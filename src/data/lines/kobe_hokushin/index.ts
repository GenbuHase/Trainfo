import type { LineDefinition } from '../../../types';
import { KOBE_HOKUSHIN_STATIONS } from './stations';
import { KOBE_HOKUSHIN_TRAIN_TYPES } from './trainTypes';

export const kobeHokushinLine: LineDefinition = {
  id: 'kobe_hokushin',
  name: '神戸市営地下鉄北神線',
  shortName: '北神線',
  operator: '神戸市交通局',
  area: 'kansai',
  lineColor: '#8d5025',
  accentColor: '#009944',
  defaultCars: 6,
  defaultBounds: [[34.6947,135.1615],[34.7716,135.2056]],
  directionNames: {
  "inbound": "谷上方面",
  "outbound": "新神戸・西神中央方面",
  "inboundFull": "谷上方面",
  "outboundFull": "新神戸・三宮・西神中央方面",
  "inboundShort": "上り（谷上方面）",
  "outboundShort": "下り（新神戸方面）"
},
  stations: KOBE_HOKUSHIN_STATIONS,
  trackSegments: [],
  trainTypes: KOBE_HOKUSHIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
