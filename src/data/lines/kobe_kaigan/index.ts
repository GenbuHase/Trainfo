import type { LineDefinition } from '../../../types';
import { KOBE_KAIGAN_STATIONS } from './stations';
import { KOBE_KAIGAN_TRAIN_TYPES } from './trainTypes';

export const kobeKaiganLine: LineDefinition = {
  id: 'kobe_kaigan',
  name: '神戸市営地下鉄海岸線',
  shortName: '海岸線',
  operator: '神戸市交通局',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 4,
  defaultBounds: [[34.6417,135.1355],[34.7017,135.2059]],
  directionNames: {
  "inbound": "三宮・花時計前方面",
  "outbound": "新長田方面",
  "inboundFull": "和田岬・ハーバーランド・三宮・花時計前方面",
  "outboundFull": "和田岬・新長田方面",
  "inboundShort": "上り（三宮・花時計前方面）",
  "outboundShort": "下り（新長田方面）"
},
  stations: KOBE_KAIGAN_STATIONS,
  trackSegments: [],
  trainTypes: KOBE_KAIGAN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
