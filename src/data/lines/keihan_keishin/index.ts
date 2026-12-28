import type { LineDefinition } from '../../../types';
import { KEIHAN_KEISHIN_STATIONS } from './stations';
import { KEIHAN_KEISHIN_TRAIN_TYPES } from './trainTypes';

export const keihanKeishinLine: LineDefinition = {
  id: 'keihan_keishin',
  name: '京阪京津線',
  shortName: '京津線',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 4,
  defaultBounds: [[34.9816,135.7923],[35.0212,135.8744]],
  directionNames: {
  "inbound": "御陵・太秦天神川方面",
  "outbound": "びわ湖浜大津方面",
  "inboundFull": "御陵・京都市役所前・太秦天神川方面",
  "outboundFull": "びわ湖浜大津方面",
  "inboundShort": "上り（御陵方面）",
  "outboundShort": "下り（びわ湖浜大津方面）"
},
  stations: KEIHAN_KEISHIN_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_KEISHIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
