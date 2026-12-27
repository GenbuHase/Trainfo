import type { LineDefinition } from '../../../types';
import { ECHIZEN_MIKUNI_AWARA_STATIONS } from './stations';
import { ECHIZEN_MIKUNI_AWARA_TRAIN_TYPES } from './trainTypes';

export const echizenMikuniAwaraLine: LineDefinition = {
  id: 'echizen_mikuni_awara',
  name: 'えちぜん鉄道三国芦原線',
  shortName: '三国芦原線',
  operator: 'えちぜん鉄道',
  area: 'hokuriku',
  lineColor: '#0073bc',
  accentColor: '#3cb371',
  defaultCars: 1,
  defaultBounds: [[36.0583,136.1301],[36.2352,136.2431]],
  directionNames: {
  "inbound": "福井方面",
  "outbound": "三国港方面",
  "inboundFull": "上り 田原町・福井方面",
  "outboundFull": "下り あわら湯のまち・三国港方面",
  "inboundShort": "上り（福井方面）",
  "outboundShort": "下り（三国港方面）"
},
  stations: ECHIZEN_MIKUNI_AWARA_STATIONS,
  trackSegments: [],
  trainTypes: ECHIZEN_MIKUNI_AWARA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
