import type { LineDefinition } from '../../../types';
import { WATARASE_KEIKOKU_STATIONS } from './stations';
import { WATARASE_KEIKOKU_TRAIN_TYPES } from './trainTypes';

export const wataraseKeikokuLine: LineDefinition = {
  id: 'watarase_keikoku',
  name: 'わたらせ渓谷鐵道わたらせ渓谷線',
  shortName: 'わたらせ渓谷線',
  operator: 'わたらせ渓谷鐵道',
  area: 'kanto',
  lineColor: '#d96b27',
  accentColor: '#7a1f1f',
  defaultCars: 1,
  defaultBounds: [[36.388,139.2422],[36.6725,139.4654]],
  directionNames: {
  "inbound": "桐生方面",
  "outbound": "間藤方面",
  "inboundFull": "上り 大間々・桐生方面",
  "outboundFull": "下り 足尾・間藤方面",
  "inboundShort": "上り（桐生方面）",
  "outboundShort": "下り（間藤方面）"
},
  stations: WATARASE_KEIKOKU_STATIONS,
  trackSegments: [],
  trainTypes: WATARASE_KEIKOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
