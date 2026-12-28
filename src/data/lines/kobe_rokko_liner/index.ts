import type { LineDefinition } from '../../../types';
import { KOBE_ROKKO_LINER_STATIONS } from './stations';
import { KOBE_ROKKO_LINER_TRAIN_TYPES } from './trainTypes';

export const kobeRokkoLinerLine: LineDefinition = {
  id: 'kobe_rokko_liner',
  name: '六甲ライナー',
  shortName: '六甲ライナー',
  operator: '神戸新交通',
  area: 'kansai',
  lineColor: '#f39800',
  accentColor: '#0073bc',
  defaultCars: 4,
  defaultBounds: [[34.6743,135.2523],[34.7295,135.2801]],
  directionNames: {
  "inbound": "住吉方面",
  "outbound": "マリンパーク方面",
  "inboundFull": "魚崎・住吉方面",
  "outboundFull": "アイランドセンター・マリンパーク方面",
  "inboundShort": "上り（住吉方面）",
  "outboundShort": "下り（マリンパーク方面）"
},
  stations: KOBE_ROKKO_LINER_STATIONS,
  trackSegments: [],
  trainTypes: KOBE_ROKKO_LINER_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
