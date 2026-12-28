import type { LineDefinition } from '../../../types';
import { HOKUTETSU_ASANOGAWA_STATIONS } from './stations';
import { HOKUTETSU_ASANOGAWA_TRAIN_TYPES } from './trainTypes';

export const hokutetsuAsanogawaLine: LineDefinition = {
  id: 'hokutetsu_asanogawa',
  name: '北陸鉄道浅野川線',
  shortName: '浅野川線',
  operator: '北陸鉄道',
  area: 'hokuriku',
  lineColor: '#e85a00',
  accentColor: '#e85a00',
  defaultCars: 2,
  defaultBounds: [[36.5683,136.6242],[36.6434,136.6618]],
  directionNames: {
  "inbound": "北鉄金沢方面",
  "outbound": "内灘方面",
  "inboundFull": "上り 北鉄金沢方面",
  "outboundFull": "下り 内灘方面",
  "inboundShort": "上り（北鉄金沢方面）",
  "outboundShort": "下り（内灘方面）"
},
  stations: HOKUTETSU_ASANOGAWA_STATIONS,
  trackSegments: [],
  trainTypes: HOKUTETSU_ASANOGAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
