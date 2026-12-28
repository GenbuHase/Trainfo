import type { LineDefinition } from '../../../types';
import { TOYOTETSU_ATSUMI_STATIONS } from './stations';
import { TOYOTETSU_ATSUMI_TRAIN_TYPES } from './trainTypes';

export const toyotetsuAtsumiLine: LineDefinition = {
  id: 'toyotetsu_atsumi',
  name: '豊橋鉄道渥美線',
  shortName: '渥美線',
  operator: '豊橋鉄道',
  area: 'tokai',
  lineColor: '#009944',
  accentColor: '#d32f2f',
  defaultCars: 3,
  defaultBounds: [[34.6569,137.259],[34.7721,137.3986]],
  directionNames: {
  "inbound": "新豊橋方面",
  "outbound": "三河田原方面",
  "inboundFull": "上り 新豊橋方面",
  "outboundFull": "下り 三河田原方面",
  "inboundShort": "上り（新豊橋方面）",
  "outboundShort": "下り（三河田原方面）"
},
  stations: TOYOTETSU_ATSUMI_STATIONS,
  trackSegments: [],
  trainTypes: TOYOTETSU_ATSUMI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
