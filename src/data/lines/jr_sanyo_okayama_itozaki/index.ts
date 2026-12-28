import type { LineDefinition } from '../../../types';
import { JR_SANYO_OKAYAMA_ITOZAKI_STATIONS } from './stations';
import { JR_SANYO_OKAYAMA_ITOZAKI_TRAIN_TYPES } from './trainTypes';

export const jrSanyoOkayamaItozakiLine: LineDefinition = {
  id: 'jr_sanyo_okayama_itozaki',
  name: 'JR山陽本線（岡山～糸崎）',
  shortName: '山陽本線（岡山～糸崎）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#f39800',
  accentColor: '#f39800',
  defaultCars: 4,
  defaultBounds: [[34.3699,133.0399],[34.6888,133.9833]],
  directionNames: {
  "inbound": "岡山方面",
  "outbound": "福山・糸崎方面",
  "inboundFull": "倉敷・岡山方面",
  "outboundFull": "倉敷・福山・尾道・糸崎方面",
  "inboundShort": "上り（岡山方面）",
  "outboundShort": "下り（糸崎方面）"
},
  stations: JR_SANYO_OKAYAMA_ITOZAKI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANYO_OKAYAMA_ITOZAKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
