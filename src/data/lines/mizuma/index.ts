import type { LineDefinition } from '../../../types';
import { MIZUMA_STATIONS } from './stations';
import { MIZUMA_TRAIN_TYPES } from './trainTypes';

export const mizumaLine: LineDefinition = {
  id: 'mizuma',
  name: '水間鉄道水間線',
  shortName: '水間線',
  operator: '水間鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[34.3933,135.3476],[34.4555,135.3956]],
  directionNames: {
  "inbound": "貝塚方面",
  "outbound": "水間観音方面",
  "inboundFull": "貝塚方面",
  "outboundFull": "水間観音方面",
  "inboundShort": "上り（貝塚方面）",
  "outboundShort": "下り（水間観音方面）"
},
  stations: MIZUMA_STATIONS,
  trackSegments: [],
  trainTypes: MIZUMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
