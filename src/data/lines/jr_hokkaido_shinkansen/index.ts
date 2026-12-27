import type { LineDefinition } from '../../../types';
import { JR_HOKKAIDO_SHINKANSEN_STATIONS } from './stations';
import { JR_HOKKAIDO_SHINKANSEN_TRAIN_TYPES } from './trainTypes';

export const jrHokkaidoShinkansenLine: LineDefinition = {
  id: 'jr_hokkaido_shinkansen',
  name: 'JR北海道新幹線',
  shortName: '北海道新幹線',
  operator: 'JR北海道',
  area: 'tohoku',
  lineColor: '#88c542',
  accentColor: '#8b4fa0',
  defaultCars: 10,
  defaultBounds: [[40.7413,140.4136],[41.9909,140.7151]],
  directionNames: {
  "inbound": "新青森・東京方面",
  "outbound": "新函館北斗方面",
  "inboundFull": "上り 新青森・盛岡・仙台・東京方面",
  "outboundFull": "下り 奥津軽いまべつ・木古内・新函館北斗方面",
  "inboundShort": "上り（新青森方面）",
  "outboundShort": "下り（新函館北斗方面）"
},
  stations: JR_HOKKAIDO_SHINKANSEN_STATIONS,
  trackSegments: [],
  trainTypes: JR_HOKKAIDO_SHINKANSEN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
