import type { LineDefinition } from '../../../types';
import { JR_SANIN_YONAGO_IZUMOSHI_STATIONS } from './stations';
import { JR_SANIN_YONAGO_IZUMOSHI_TRAIN_TYPES } from './trainTypes';

export const jrSaninYonagoIzumoshiLine: LineDefinition = {
  id: 'jr_sanin_yonago_izumoshi',
  name: 'JR山陰本線（米子～出雲市）',
  shortName: '山陰本線（米子～出雲市）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 2,
  defaultBounds: [[35.3507,132.7103],[35.474,133.3831]],
  directionNames: {
  "inbound": "米子・岡山方面",
  "outbound": "松江・出雲市方面",
  "inboundFull": "米子・鳥取・岡山方面",
  "outboundFull": "松江・宍道・出雲市方面",
  "inboundShort": "上り（米子方面）",
  "outboundShort": "下り（出雲市方面）"
},
  stations: JR_SANIN_YONAGO_IZUMOSHI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANIN_YONAGO_IZUMOSHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
