import type { LineDefinition } from '../../../types';
import { DISNEY_RESORT_LINE_STATIONS } from './stations';
import { DISNEY_RESORT_LINE_TRAIN_TYPES } from './trainTypes';

export const disneyResortLineLine: LineDefinition = {
  id: 'disney_resort_line',
  name: 'ディズニーリゾートライン',
  shortName: 'リゾートライン',
  operator: '舞浜リゾートライン',
  area: 'kanto',
  lineColor: '#e6007e',
  accentColor: '#009fe8',
  defaultCars: 6,
  defaultBounds: [[35.6174,139.8664],[35.646,139.8995]],
  directionNames: {
  "inbound": "リゾートゲートウェイ方面",
  "outbound": "東京ディズニーシー方面（左回り）",
  "inboundFull": "リゾートゲートウェイ・ステーション方面",
  "outboundFull": "左回り（東京ディズニーランド・ベイサイド・東京ディズニーシー方面）",
  "inboundShort": "上り（リゾートゲートウェイ方面）",
  "outboundShort": "下り（左回り）"
},
  stations: DISNEY_RESORT_LINE_STATIONS,
  trackSegments: [],
  trainTypes: DISNEY_RESORT_LINE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
