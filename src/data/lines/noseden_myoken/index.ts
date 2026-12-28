import type { LineDefinition } from '../../../types';
import { NOSEDEN_MYOKEN_STATIONS } from './stations';
import { NOSEDEN_MYOKEN_TRAIN_TYPES } from './trainTypes';

export const nosedenMyokenLine: LineDefinition = {
  id: 'noseden_myoken',
  name: '能勢電鉄妙見線',
  shortName: '妙見線',
  operator: '能勢電鉄',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 4,
  defaultBounds: [[34.8176,135.4027],[34.9216,135.4548]],
  directionNames: {
  "inbound": "川西能勢口方面",
  "outbound": "山下・妙見口方面",
  "inboundFull": "川西能勢口・大阪梅田方面",
  "outboundFull": "山下・妙見口・日生中央方面",
  "inboundShort": "上り（川西能勢口方面）",
  "outboundShort": "下り（妙見口方面）"
},
  stations: NOSEDEN_MYOKEN_STATIONS,
  trackSegments: [],
  trainTypes: NOSEDEN_MYOKEN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
