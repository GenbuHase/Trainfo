import type { LineDefinition } from '../../../types';
import { MITAKE_CABLE_STATIONS } from './stations';
import { MITAKE_CABLE_TRAIN_TYPES } from './trainTypes';

export const mitakeCableLine: LineDefinition = {
  id: 'mitake_cable',
  name: '御岳山ケーブルカー',
  shortName: '御岳山ケーブル',
  operator: '御岳登山鉄道',
  area: 'kanto',
  lineColor: '#0073bc',
  accentColor: '#2e7d32',
  defaultCars: 1,
  defaultBounds: [[35.7797,139.1436],[35.806,139.1713]],
  directionNames: {
  "inbound": "滝本方面",
  "outbound": "御岳山方面",
  "inboundFull": "下り 滝本方面",
  "outboundFull": "上り 御岳山方面",
  "inboundShort": "上り（滝本方面）",
  "outboundShort": "下り（御岳山方面）"
},
  stations: MITAKE_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: MITAKE_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
