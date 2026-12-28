import type { LineDefinition } from '../../../types';
import { KEIHAN_ISHIYAMA_SAKAMOTO_STATIONS } from './stations';
import { KEIHAN_ISHIYAMA_SAKAMOTO_TRAIN_TYPES } from './trainTypes';

export const keihanIshiyamaSakamotoLine: LineDefinition = {
  id: 'keihan_ishiyama_sakamoto',
  name: '京阪石山坂本線',
  shortName: '石山坂本線',
  operator: '京阪電気鉄道',
  area: 'kansai',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 2,
  defaultBounds: [[34.9573,135.8454],[35.0805,135.9134]],
  directionNames: {
  "inbound": "石山寺方面",
  "outbound": "びわ湖浜大津・坂本比叡山口方面",
  "inboundFull": "石山寺方面",
  "outboundFull": "びわ湖浜大津・坂本比叡山口方面",
  "inboundShort": "上り（石山寺方面）",
  "outboundShort": "下り（坂本比叡山口方面）"
},
  stations: KEIHAN_ISHIYAMA_SAKAMOTO_STATIONS,
  trackSegments: [],
  trainTypes: KEIHAN_ISHIYAMA_SAKAMOTO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
