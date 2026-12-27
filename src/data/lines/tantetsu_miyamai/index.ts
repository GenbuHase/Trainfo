import type { LineDefinition } from '../../../types';
import { TANTETSU_MIYAMAI_STATIONS } from './stations';
import { TANTETSU_MIYAMAI_TRAIN_TYPES } from './trainTypes';

export const tantetsuMiyamaiLine: LineDefinition = {
  id: 'tantetsu_miyamai',
  name: '京都丹後鉄道宮舞線',
  shortName: '宮舞線',
  operator: '京都丹後鉄道',
  area: 'kansai',
  lineColor: '#00a0e9',
  accentColor: '#003f8e',
  defaultCars: 1,
  defaultBounds: [[35.4317,135.1893],[35.5538,135.341]],
  directionNames: {
  "inbound": "西舞鶴方面",
  "outbound": "宮津・天橋立方面",
  "inboundFull": "西舞鶴方面",
  "outboundFull": "宮津・天橋立・豊岡方面",
  "inboundShort": "上り（西舞鶴方面）",
  "outboundShort": "下り（宮津方面）"
},
  stations: TANTETSU_MIYAMAI_STATIONS,
  trackSegments: [],
  trainTypes: TANTETSU_MIYAMAI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
