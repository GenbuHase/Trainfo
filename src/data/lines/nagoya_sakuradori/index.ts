import type { LineDefinition } from '../../../types';
import { NAGOYA_SAKURADORI_STATIONS } from './stations';
import { NAGOYA_SAKURADORI_TRAIN_TYPES } from './trainTypes';

export const nagoyaSakuradoriLine: LineDefinition = {
  id: 'nagoya_sakuradori',
  name: '名古屋市営地下鉄桜通線',
  shortName: '桜通線',
  operator: '名古屋市交通局',
  area: 'tokai',
  lineColor: '#c9252d',
  accentColor: '#c9252d',
  defaultCars: 5,
  defaultBounds: [[35.0848,136.8632],[35.1841,137.0078]],
  directionNames: {
  "inbound": "太閤通方面",
  "outbound": "徳重方面",
  "inboundFull": "名古屋・太閤通方面",
  "outboundFull": "今池・新瑞橋・徳重方面",
  "inboundShort": "上り（太閤通方面）",
  "outboundShort": "下り（徳重方面）"
},
  stations: NAGOYA_SAKURADORI_STATIONS,
  trackSegments: [],
  trainTypes: NAGOYA_SAKURADORI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
