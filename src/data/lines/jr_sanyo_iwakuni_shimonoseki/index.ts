import type { LineDefinition } from '../../../types';
import { JR_SANYO_IWAKUNI_SHIMONOSEKI_STATIONS } from './stations';
import { JR_SANYO_IWAKUNI_SHIMONOSEKI_TRAIN_TYPES } from './trainTypes';

export const jrSanyoIwakuniShimonosekiLine: LineDefinition = {
  id: 'jr_sanyo_iwakuni_shimonoseki',
  name: 'JR山陽本線（岩国～下関）',
  shortName: '山陽本線（岩国～下関）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#e60012',
  accentColor: '#e60012',
  defaultCars: 4,
  defaultBounds: [[33.9316,130.8174],[34.1895,132.3298]],
  directionNames: {
  "inbound": "岩国・広島方面",
  "outbound": "徳山・新山口・下関方面",
  "inboundFull": "柳井・岩国・広島方面",
  "outboundFull": "徳山・新山口・厚狭・下関方面",
  "inboundShort": "上り（岩国方面）",
  "outboundShort": "下り（下関方面）"
},
  stations: JR_SANYO_IWAKUNI_SHIMONOSEKI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANYO_IWAKUNI_SHIMONOSEKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
