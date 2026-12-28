import type { LineDefinition } from '../../../types';
import { NISHIKIGAWA_STATIONS } from './stations';
import { NISHIKIGAWA_TRAIN_TYPES } from './trainTypes';

export const nishikigawaLine: LineDefinition = {
  id: 'nishikigawa',
  name: '錦川鉄道錦川清流線',
  shortName: '錦川清流線',
  operator: '錦川鉄道',
  area: 'chugoku',
  lineColor: '#00a0e9',
  accentColor: '#2e7d32',
  defaultCars: 1,
  defaultBounds: [[34.1466,131.9458],[34.2749,132.1945]],
  directionNames: {
  "inbound": "川西・岩国方面",
  "outbound": "錦町方面",
  "inboundFull": "川西・岩国方面",
  "outboundFull": "北河内・錦町方面",
  "inboundShort": "上り（岩国方面）",
  "outboundShort": "下り（錦町方面）"
},
  stations: NISHIKIGAWA_STATIONS,
  trackSegments: [],
  trainTypes: NISHIKIGAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
