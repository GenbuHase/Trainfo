import type { LineDefinition } from '../../../types';
import { KYOTO_TOZAI_STATIONS } from './stations';
import { KYOTO_TOZAI_TRAIN_TYPES } from './trainTypes';

export const kyotoTozaiLine: LineDefinition = {
  id: 'kyoto_tozai',
  name: '京都市営地下鉄東西線',
  shortName: '東西線',
  operator: '京都市交通局',
  area: 'kansai',
  lineColor: '#e9546b',
  accentColor: '#e9546b',
  defaultCars: 6,
  defaultBounds: [[34.9238,135.7053],[35.0219,135.8273]],
  directionNames: {
  "inbound": "六地蔵方面",
  "outbound": "太秦天神川方面",
  "inboundFull": "山科・六地蔵方面",
  "outboundFull": "三条京阪・烏丸御池・太秦天神川方面",
  "inboundShort": "上り（六地蔵方面）",
  "outboundShort": "下り（太秦天神川方面）"
},
  stations: KYOTO_TOZAI_STATIONS,
  trackSegments: [],
  trainTypes: KYOTO_TOZAI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
