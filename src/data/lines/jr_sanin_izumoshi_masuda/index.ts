import type { LineDefinition } from '../../../types';
import { JR_SANIN_IZUMOSHI_MASUDA_STATIONS } from './stations';
import { JR_SANIN_IZUMOSHI_MASUDA_TRAIN_TYPES } from './trainTypes';

export const jrSaninIzumoshiMasudaLine: LineDefinition = {
  id: 'jr_sanin_izumoshi_masuda',
  name: 'JR山陰本線（出雲市～益田）',
  shortName: '山陰本線（出雲市～益田）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 2,
  defaultBounds: [[34.6236,131.7659],[35.4153,132.8301]],
  directionNames: {
  "inbound": "出雲市・米子方面",
  "outbound": "浜田・益田方面",
  "inboundFull": "大田市・出雲市・米子方面",
  "outboundFull": "江津・浜田・益田方面",
  "inboundShort": "上り（出雲市方面）",
  "outboundShort": "下り（益田方面）"
},
  stations: JR_SANIN_IZUMOSHI_MASUDA_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANIN_IZUMOSHI_MASUDA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
