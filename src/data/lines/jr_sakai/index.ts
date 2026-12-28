import type { LineDefinition } from '../../../types';
import { JR_SAKAI_STATIONS } from './stations';
import { JR_SAKAI_TRAIN_TYPES } from './trainTypes';

export const jrSakaiLine: LineDefinition = {
  id: 'jr_sakai',
  name: 'JR境線',
  shortName: '境線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 2,
  defaultBounds: [[35.4133,133.2127],[35.5551,133.3501]],
  directionNames: {
  "inbound": "米子方面",
  "outbound": "境港方面",
  "inboundFull": "米子方面",
  "outboundFull": "米子空港・境港方面",
  "inboundShort": "上り（米子方面）",
  "outboundShort": "下り（境港方面）"
},
  stations: JR_SAKAI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SAKAI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
