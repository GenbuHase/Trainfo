import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_CHUO_STATIONS } from './stations';
import { OSAKA_METRO_CHUO_TRAIN_TYPES } from './trainTypes';

export const osakaMetroChuoLine: LineDefinition = {
  id: 'osaka_metro_chuo',
  name: 'Osaka Metro中央線',
  shortName: '中央線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#019a66',
  accentColor: '#019a66',
  defaultCars: 6,
  defaultBounds: [[34.6326,135.3746],[34.692,135.6071]],
  directionNames: {
  "inbound": "夢洲・コスモスクエア方面",
  "outbound": "長田・生駒方面",
  "inboundFull": "弁天町・コスモスクエア・夢洲方面",
  "outboundFull": "本町・森ノ宮・長田・学研奈良登美ヶ丘方面",
  "inboundShort": "上り（夢洲方面）",
  "outboundShort": "下り（長田方面）"
},
  stations: OSAKA_METRO_CHUO_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_CHUO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
