import type { LineDefinition } from '../../../types';
import { JR_SANIN_KINOSAKI_TOTTORI_STATIONS } from './stations';
import { JR_SANIN_KINOSAKI_TOTTORI_TRAIN_TYPES } from './trainTypes';

export const jrSaninKinosakiTottoriLine: LineDefinition = {
  id: 'jr_sanin_kinosaki_tottori',
  name: 'JR山陰本線（城崎温泉～鳥取）',
  shortName: '山陰本線（城崎温泉～鳥取）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#88c542',
  accentColor: '#88c542',
  defaultCars: 2,
  defaultBounds: [[35.4813,134.1789],[35.6659,134.8606]],
  directionNames: {
  "inbound": "城崎温泉・豊岡方面",
  "outbound": "浜坂・鳥取方面",
  "inboundFull": "城崎温泉・豊岡・姫路方面",
  "outboundFull": "香住・浜坂・鳥取・米子方面",
  "inboundShort": "上り（城崎温泉方面）",
  "outboundShort": "下り（鳥取方面）"
},
  stations: JR_SANIN_KINOSAKI_TOTTORI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANIN_KINOSAKI_TOTTORI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
