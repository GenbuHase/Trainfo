import type { LineDefinition } from '../../../types';
import { JR_KISUKI_STATIONS } from './stations';
import { JR_KISUKI_TRAIN_TYPES } from './trainTypes';

export const jrKisukiLine: LineDefinition = {
  id: 'jr_kisuki',
  name: 'JR木次線',
  shortName: '木次線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#ffd400',
  accentColor: '#ffd400',
  defaultCars: 1,
  defaultBounds: [[34.9687,132.8824],[35.4391,133.1678]],
  directionNames: {
  "inbound": "宍道方面",
  "outbound": "出雲横田・備後落合方面",
  "inboundFull": "木次・宍道・松江方面",
  "outboundFull": "出雲横田・備後落合方面",
  "inboundShort": "上り（宍道方面）",
  "outboundShort": "下り（備後落合方面）"
},
  stations: JR_KISUKI_STATIONS,
  trackSegments: [],
  trainTypes: JR_KISUKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
