import type { LineDefinition } from '../../../types';
import { TANTETSU_MIYATOYO_STATIONS } from './stations';
import { TANTETSU_MIYATOYO_TRAIN_TYPES } from './trainTypes';

export const tantetsuMiyatoyoLine: LineDefinition = {
  id: 'tantetsu_miyatoyo',
  name: '京都丹後鉄道宮豊線',
  shortName: '宮豊線',
  operator: '京都丹後鉄道',
  area: 'kansai',
  lineColor: '#d32f2f',
  accentColor: '#003f8e',
  defaultCars: 1,
  defaultBounds: [[35.5236,134.7825],[35.678,135.2306]],
  directionNames: {
  "inbound": "宮津方面",
  "outbound": "天橋立・豊岡方面",
  "inboundFull": "宮津・西舞鶴・福知山方面",
  "outboundFull": "天橋立・網野・久美浜・豊岡方面",
  "inboundShort": "上り（宮津方面）",
  "outboundShort": "下り（豊岡方面）"
},
  stations: TANTETSU_MIYATOYO_STATIONS,
  trackSegments: [],
  trainTypes: TANTETSU_MIYATOYO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
