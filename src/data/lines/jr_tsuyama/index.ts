import type { LineDefinition } from '../../../types';
import { JR_TSUYAMA_STATIONS } from './stations';
import { JR_TSUYAMA_TRAIN_TYPES } from './trainTypes';

export const jrTsuyamaLine: LineDefinition = {
  id: 'jr_tsuyama',
  name: 'JR津山線',
  shortName: '津山線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 2,
  defaultBounds: [[34.6359,133.8892],[35.0856,134.0132]],
  directionNames: {
  "inbound": "岡山方面",
  "outbound": "津山方面",
  "inboundFull": "岡山方面",
  "outboundFull": "福渡・弓削・津山方面",
  "inboundShort": "上り（岡山方面）",
  "outboundShort": "下り（津山方面）"
},
  stations: JR_TSUYAMA_STATIONS,
  trackSegments: [],
  trainTypes: JR_TSUYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
