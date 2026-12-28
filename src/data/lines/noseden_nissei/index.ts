import type { LineDefinition } from '../../../types';
import { NOSEDEN_NISSEI_STATIONS } from './stations';
import { NOSEDEN_NISSEI_TRAIN_TYPES } from './trainTypes';

export const nosedenNisseiLine: LineDefinition = {
  id: 'noseden_nissei',
  name: '能勢電鉄日生線',
  shortName: '日生線',
  operator: '能勢電鉄',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#0073bc',
  defaultCars: 4,
  defaultBounds: [[34.8833,135.383],[34.9165,135.4225]],
  directionNames: {
  "inbound": "山下・川西能勢口方面",
  "outbound": "日生中央方面",
  "inboundFull": "山下・川西能勢口・大阪梅田方面",
  "outboundFull": "日生中央方面",
  "inboundShort": "上り（山下方面）",
  "outboundShort": "下り（日生中央方面）"
},
  stations: NOSEDEN_NISSEI_STATIONS,
  trackSegments: [],
  trainTypes: NOSEDEN_NISSEI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
