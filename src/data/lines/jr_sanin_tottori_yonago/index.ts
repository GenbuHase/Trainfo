import type { LineDefinition } from '../../../types';
import { JR_SANIN_TOTTORI_YONAGO_STATIONS } from './stations';
import { JR_SANIN_TOTTORI_YONAGO_TRAIN_TYPES } from './trainTypes';

export const jrSaninTottoriYonagoLine: LineDefinition = {
  id: 'jr_sanin_tottori_yonago',
  name: 'JR山陰本線（鳥取～米子）',
  shortName: '山陰本線（鳥取～米子）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#88c542',
  accentColor: '#88c542',
  defaultCars: 2,
  defaultBounds: [[35.4133,133.2656],[35.5341,134.2971]],
  directionNames: {
  "inbound": "鳥取方面",
  "outbound": "倉吉・米子方面",
  "inboundFull": "鳥取・大阪・岡山方面",
  "outboundFull": "倉吉・伯耆大山・米子・出雲市方面",
  "inboundShort": "上り（鳥取方面）",
  "outboundShort": "下り（米子方面）"
},
  stations: JR_SANIN_TOTTORI_YONAGO_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANIN_TOTTORI_YONAGO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
