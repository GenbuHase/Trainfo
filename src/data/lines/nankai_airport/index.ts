import type { LineDefinition } from '../../../types';
import { NANKAI_AIRPORT_STATIONS } from './stations';
import { NANKAI_AIRPORT_TRAIN_TYPES } from './trainTypes';

export const nankaiAirportLine: LineDefinition = {
  id: 'nankai_airport',
  name: '南海空港線',
  shortName: '空港線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 6,
  defaultBounds: [[34.4008,135.2336],[34.4459,135.3269]],
  directionNames: {
  "inbound": "泉佐野・難波方面",
  "outbound": "関西空港方面",
  "inboundFull": "泉佐野・難波方面",
  "outboundFull": "関西空港方面",
  "inboundShort": "上り（泉佐野方面）",
  "outboundShort": "下り（関西空港方面）"
},
  stations: NANKAI_AIRPORT_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_AIRPORT_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
