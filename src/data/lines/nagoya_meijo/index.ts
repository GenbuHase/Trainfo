import type { LineDefinition } from '../../../types';
import { NAGOYA_MEIJO_STATIONS } from './stations';
import { NAGOYA_MEIJO_TRAIN_TYPES } from './trainTypes';

export const nagoyaMeijoLine: LineDefinition = {
  id: 'nagoya_meijo',
  name: '名古屋市営地下鉄名城線',
  shortName: '名城線',
  operator: '名古屋市交通局',
  area: 'tokai',
  lineColor: '#b563a8',
  accentColor: '#b563a8',
  defaultCars: 6,
  defaultBounds: [[35.1065,136.8906],[35.2072,136.9767]],
  directionNames: {
  "inbound": "左回り",
  "outbound": "右回り",
  "inboundFull": "左回り（金山・栄・大曽根方面）",
  "outboundFull": "右回り（栄・本山・八事・新瑞橋方面）",
  "inboundShort": "左回り",
  "outboundShort": "右回り"
},
  stations: NAGOYA_MEIJO_STATIONS,
  trackSegments: [],
  trainTypes: NAGOYA_MEIJO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
