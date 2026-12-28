import type { LineDefinition } from '../../../types';
import { YUTORITO_STATIONS } from './stations';
import { YUTORITO_TRAIN_TYPES } from './trainTypes';

export const yutoritoLine: LineDefinition = {
  id: 'yutorito',
  name: 'ゆとりーとライン',
  shortName: 'ゆとりーとライン',
  operator: '名古屋ガイドウェイバス',
  area: 'tokai',
  lineColor: '#008c45',
  accentColor: '#008c45',
  defaultCars: 1,
  defaultBounds: [[35.1788,136.9274],[35.226,136.9885]],
  directionNames: {
  "inbound": "大曽根方面",
  "outbound": "小幡緑地方面",
  "inboundFull": "上り 大曽根方面",
  "outboundFull": "下り 小幡緑地方面",
  "inboundShort": "上り（大曽根方面）",
  "outboundShort": "下り（小幡緑地方面）"
},
  stations: YUTORITO_STATIONS,
  trackSegments: [],
  trainTypes: YUTORITO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
