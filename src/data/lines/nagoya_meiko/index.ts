import type { LineDefinition } from '../../../types';
import { NAGOYA_MEIKO_STATIONS } from './stations';
import { NAGOYA_MEIKO_TRAIN_TYPES } from './trainTypes';

export const nagoyaMeikoLine: LineDefinition = {
  id: 'nagoya_meiko',
  name: '名古屋市営地下鉄名港線',
  shortName: '名港線',
  operator: '名古屋市交通局',
  area: 'tokai',
  lineColor: '#b563a8',
  accentColor: '#ffffff',
  defaultCars: 6,
  defaultBounds: [[35.0832,136.8719],[35.153,136.9109]],
  directionNames: {
  "inbound": "金山・大曽根方面",
  "outbound": "名古屋港方面",
  "inboundFull": "金山・栄・大曽根方面",
  "outboundFull": "名古屋港方面",
  "inboundShort": "上り（金山方面）",
  "outboundShort": "下り（名古屋港方面）"
},
  stations: NAGOYA_MEIKO_STATIONS,
  trackSegments: [],
  trainTypes: NAGOYA_MEIKO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
