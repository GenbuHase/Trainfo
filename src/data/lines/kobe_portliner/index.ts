import type { LineDefinition } from '../../../types';
import { KOBE_PORTLINER_STATIONS } from './stations';
import { KOBE_PORTLINER_TRAIN_TYPES } from './trainTypes';

export const kobePortlinerLine: LineDefinition = {
  id: 'kobe_portliner',
  name: 'ポートライナー',
  shortName: 'ポートライナー',
  operator: '神戸新交通',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#00a0e9',
  defaultCars: 6,
  defaultBounds: [[34.6273,135.1853],[34.7045,135.2391]],
  directionNames: {
  "inbound": "三宮方面",
  "outbound": "神戸空港・北埠頭方面",
  "inboundFull": "三宮方面",
  "outboundFull": "医療センター・神戸空港・北埠頭方面",
  "inboundShort": "上り（三宮方面）",
  "outboundShort": "下り（神戸空港方面）"
},
  stations: KOBE_PORTLINER_STATIONS,
  trackSegments: [],
  trainTypes: KOBE_PORTLINER_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
