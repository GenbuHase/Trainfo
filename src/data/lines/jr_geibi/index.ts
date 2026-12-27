import type { LineDefinition } from '../../../types';
import { JR_GEIBI_STATIONS } from './stations';
import { JR_GEIBI_TRAIN_TYPES } from './trainTypes';

export const jrGeibiLine: LineDefinition = {
  id: 'jr_geibi',
  name: 'JR芸備線',
  shortName: '芸備線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#9333ea',
  accentColor: '#9333ea',
  defaultCars: 2,
  defaultBounds: [[34.3485,132.4022],[35.06,133.4745]],
  directionNames: {
  "inbound": "備中神代・三次方面",
  "outbound": "広島方面",
  "inboundFull": "三次・備後落合・新見方面",
  "outboundFull": "三次・下深川・広島方面",
  "inboundShort": "上り（新見方面）",
  "outboundShort": "下り（広島方面）"
},
  stations: JR_GEIBI_STATIONS,
  trackSegments: [],
  trainTypes: JR_GEIBI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
