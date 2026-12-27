import type { LineDefinition } from '../../../types';
import { JR_KABE_STATIONS } from './stations';
import { JR_KABE_TRAIN_TYPES } from './trainTypes';

export const jrKabeLine: LineDefinition = {
  id: 'jr_kabe',
  name: 'JR可部線',
  shortName: '可部線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#00a0e9',
  accentColor: '#00a0e9',
  defaultCars: 4,
  defaultBounds: [[34.4005,132.4373],[34.5272,132.5231]],
  directionNames: {
  "inbound": "横川・広島方面",
  "outbound": "可部・あき亀山方面",
  "inboundFull": "横川・広島方面",
  "outboundFull": "緑井・可部・あき亀山方面",
  "inboundShort": "上り（横川方面）",
  "outboundShort": "下り（あき亀山方面）"
},
  stations: JR_KABE_STATIONS,
  trackSegments: [],
  trainTypes: JR_KABE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
