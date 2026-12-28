import type { LineDefinition } from '../../../types';
import { ICHIBATA_TAISHA_STATIONS } from './stations';
import { ICHIBATA_TAISHA_TRAIN_TYPES } from './trainTypes';

export const ichibataTaishaLine: LineDefinition = {
  id: 'ichibata_taisha',
  name: '一畑電車大社線',
  shortName: '大社線',
  operator: '一畑電車',
  area: 'chugoku',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[35.3792,132.6772],[35.4051,132.7863]],
  directionNames: {
  "inbound": "川跡・電鉄出雲市方面",
  "outbound": "出雲大社前方面",
  "inboundFull": "川跡・電鉄出雲市・松江しんじ湖温泉方面",
  "outboundFull": "出雲大社前方面",
  "inboundShort": "上り（川跡方面）",
  "outboundShort": "下り（出雲大社前方面）"
},
  stations: ICHIBATA_TAISHA_STATIONS,
  trackSegments: [],
  trainTypes: ICHIBATA_TAISHA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
