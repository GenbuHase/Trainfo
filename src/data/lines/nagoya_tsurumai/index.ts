import type { LineDefinition } from '../../../types';
import { NAGOYA_TSURUMAI_STATIONS } from './stations';
import { NAGOYA_TSURUMAI_TRAIN_TYPES } from './trainTypes';

export const nagoyaTsurumaiLine: LineDefinition = {
  id: 'nagoya_tsurumai',
  name: '名古屋市営地下鉄鶴舞線',
  shortName: '鶴舞線',
  operator: '名古屋市交通局',
  area: 'tokai',
  lineColor: '#009cd2',
  accentColor: '#009cd2',
  defaultCars: 6,
  defaultBounds: [[35.1111,136.8656],[35.2335,137.0299]],
  directionNames: {
  "inbound": "上小田井・犬山方面",
  "outbound": "赤池・豊田市方面",
  "inboundFull": "上小田井・岩倉・犬山方面",
  "outboundFull": "赤池・豊田市方面",
  "inboundShort": "上り（上小田井方面）",
  "outboundShort": "下り（赤池方面）"
},
  stations: NAGOYA_TSURUMAI_STATIONS,
  trackSegments: [],
  trainTypes: NAGOYA_TSURUMAI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
