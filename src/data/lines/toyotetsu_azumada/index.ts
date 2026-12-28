import type { LineDefinition } from '../../../types';
import { TOYOTETSU_AZUMADA_STATIONS } from './stations';
import { TOYOTETSU_AZUMADA_TRAIN_TYPES } from './trainTypes';

export const toyotetsuAzumadaLine: LineDefinition = {
  id: 'toyotetsu_azumada',
  name: '豊橋鉄道東田本線',
  shortName: '東田本線',
  operator: '豊橋鉄道',
  area: 'tokai',
  lineColor: '#e60012',
  accentColor: '#f39800',
  defaultCars: 1,
  defaultBounds: [[34.7486,137.373],[34.7773,137.4393]],
  directionNames: {
  "inbound": "駅前方面",
  "outbound": "赤岩口・運動公園前方面",
  "inboundFull": "駅前方面",
  "outboundFull": "赤岩口・運動公園前方面",
  "inboundShort": "上り（駅前方面）",
  "outboundShort": "下り（赤岩口方面）"
},
  stations: TOYOTETSU_AZUMADA_STATIONS,
  trackSegments: [],
  trainTypes: TOYOTETSU_AZUMADA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
