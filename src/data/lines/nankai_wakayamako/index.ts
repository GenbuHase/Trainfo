import type { LineDefinition } from '../../../types';
import { NANKAI_WAKAYAMAKO_STATIONS } from './stations';
import { NANKAI_WAKAYAMAKO_TRAIN_TYPES } from './trainTypes';

export const nankaiWakayamakoLine: LineDefinition = {
  id: 'nankai_wakayamako',
  name: '南海和歌山港線',
  shortName: '和歌山港線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#003f8e',
  accentColor: '#003f8e',
  defaultCars: 2,
  defaultBounds: [[34.2071,135.1363],[34.2467,135.1766]],
  directionNames: {
  "inbound": "和歌山市方面",
  "outbound": "和歌山港方面",
  "inboundFull": "和歌山市・難波方面",
  "outboundFull": "和歌山港方面",
  "inboundShort": "上り（和歌山市方面）",
  "outboundShort": "下り（和歌山港方面）"
},
  stations: NANKAI_WAKAYAMAKO_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_WAKAYAMAKO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
