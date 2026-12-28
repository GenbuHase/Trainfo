import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_YOTSUBASHI_STATIONS } from './stations';
import { OSAKA_METRO_YOTSUBASHI_TRAIN_TYPES } from './trainTypes';

export const osakaMetroYotsubashiLine: LineDefinition = {
  id: 'osaka_metro_yotsubashi',
  name: 'Osaka Metro四つ橋線',
  shortName: '四つ橋線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#0078ba',
  accentColor: '#0078ba',
  defaultCars: 6,
  defaultBounds: [[34.5996,135.4631],[34.7095,135.5079]],
  directionNames: {
  "inbound": "西梅田方面",
  "outbound": "住之江公園方面",
  "inboundFull": "なんば・本町・西梅田方面",
  "outboundFull": "大国町・岸里・住之江公園方面",
  "inboundShort": "上り（西梅田方面）",
  "outboundShort": "下り（住之江公園方面）"
},
  stations: OSAKA_METRO_YOTSUBASHI_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_YOTSUBASHI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
