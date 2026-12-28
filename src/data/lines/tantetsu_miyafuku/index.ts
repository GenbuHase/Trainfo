import type { LineDefinition } from '../../../types';
import { TANTETSU_MIYAFUKU_STATIONS } from './stations';
import { TANTETSU_MIYAFUKU_TRAIN_TYPES } from './trainTypes';

export const tantetsuMiyafukuLine: LineDefinition = {
  id: 'tantetsu_miyafuku',
  name: '京都丹後鉄道宮福線',
  shortName: '宮福線',
  operator: '京都丹後鉄道',
  area: 'kansai',
  lineColor: '#003f8e',
  accentColor: '#d32f2f',
  defaultCars: 2,
  defaultBounds: [[35.2775,135.0917],[35.5533,135.2097]],
  directionNames: {
  "inbound": "福知山方面",
  "outbound": "宮津・天橋立方面",
  "inboundFull": "上り 福知山・京都方面",
  "outboundFull": "下り 大江・宮津・天橋立方面",
  "inboundShort": "上り（福知山方面）",
  "outboundShort": "下り（宮津方面）"
},
  stations: TANTETSU_MIYAFUKU_STATIONS,
  trackSegments: [],
  trainTypes: TANTETSU_MIYAFUKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
