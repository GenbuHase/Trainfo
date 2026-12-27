import type { LineDefinition } from '../../../types';
import { JR_INBI_STATIONS } from './stations';
import { JR_INBI_TRAIN_TYPES } from './trainTypes';

export const jrInbiLine: LineDefinition = {
  id: 'jr_inbi',
  name: 'JR因美線',
  shortName: '因美線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#8d5025',
  accentColor: '#8d5025',
  defaultCars: 2,
  defaultBounds: [[35.0238,134.0131],[35.5289,134.2783]],
  directionNames: {
  "inbound": "鳥取方面",
  "outbound": "智頭・東津山方面",
  "inboundFull": "郡家・鳥取方面",
  "outboundFull": "智頭・津山・東津山方面",
  "inboundShort": "上り（鳥取方面）",
  "outboundShort": "下り（東津山方面）"
},
  stations: JR_INBI_STATIONS,
  trackSegments: [],
  trainTypes: JR_INBI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
