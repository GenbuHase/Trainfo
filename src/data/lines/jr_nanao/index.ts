import type { LineDefinition } from '../../../types';
import { JR_NANAO_STATIONS } from './stations';
import { JR_NANAO_TRAIN_TYPES } from './trainTypes';

export const jrNanaoLine: LineDefinition = {
  id: 'jr_nanao',
  name: 'JR七尾線',
  shortName: '七尾線',
  operator: 'JR西日本',
  area: 'hokuriku',
  lineColor: '#a81e3f',
  accentColor: '#a81e3f',
  defaultCars: 3,
  defaultBounds: [[36.6248,136.6821],[37.1081,136.985]],
  directionNames: {
  "inbound": "津幡・金沢方面",
  "outbound": "七尾・和倉温泉方面",
  "inboundFull": "上り 羽咋・津幡・金沢方面",
  "outboundFull": "下り 羽咋・七尾・和倉温泉方面",
  "inboundShort": "上り（金沢方面）",
  "outboundShort": "下り（和倉温泉方面）"
},
  stations: JR_NANAO_STATIONS,
  trackSegments: [],
  trainTypes: JR_NANAO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
