import type { LineDefinition } from '../../../types';
import { ASTRAM_LINE_STATIONS } from './stations';
import { ASTRAM_LINE_TRAIN_TYPES } from './trainTypes';

export const astramLineLine: LineDefinition = {
  id: 'astram_line',
  name: 'アストラムライン',
  shortName: 'アストラムライン',
  operator: '広島高速交通',
  area: 'chugoku',
  lineColor: '#ffcc00',
  accentColor: '#1e3a8a',
  defaultCars: 6,
  defaultBounds: [[34.3838,132.3902],[34.4857,132.4869]],
  directionNames: {
  "inbound": "本通方面",
  "outbound": "広域公園前方面",
  "inboundFull": "新白島・本通方面",
  "outboundFull": "大町・長楽寺・広域公園前方面",
  "inboundShort": "上り（本通方面）",
  "outboundShort": "下り（広域公園前方面）"
},
  stations: ASTRAM_LINE_STATIONS,
  trackSegments: [],
  trainTypes: ASTRAM_LINE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
