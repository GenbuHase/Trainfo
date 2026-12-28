import type { LineDefinition } from '../../../types';
import { KURAMA_CABLE_STATIONS } from './stations';
import { KURAMA_CABLE_TRAIN_TYPES } from './trainTypes';

export const kuramaCableLine: LineDefinition = {
  id: 'kurama_cable',
  name: '鞍馬山鋼索鉄道',
  shortName: '鞍馬山ケーブル',
  operator: '鞍馬寺',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[35.1048,135.7628],[35.1263,135.7828]],
  directionNames: {
  "inbound": "山門方面",
  "outbound": "多宝塔方面",
  "inboundFull": "下り 山門方面",
  "outboundFull": "上り 多宝塔方面",
  "inboundShort": "上り（山門方面）",
  "outboundShort": "下り（多宝塔方面）"
},
  stations: KURAMA_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: KURAMA_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
