import type { LineDefinition } from '../../../types';
import { JR_ETSUMI_HOKU_STATIONS } from './stations';
import { JR_ETSUMI_HOKU_TRAIN_TYPES } from './trainTypes';

export const jrEtsumiHokuLine: LineDefinition = {
  id: 'jr_etsumi_hoku',
  name: 'JR越美北線（九頭竜線）',
  shortName: '越美北線',
  operator: 'JR西日本',
  area: 'hokuriku',
  lineColor: '#3cb371',
  accentColor: '#3cb371',
  defaultCars: 1,
  defaultBounds: [[35.8937,136.1831],[36.0499,136.697]],
  directionNames: {
  "inbound": "福井方面",
  "outbound": "九頭竜湖方面",
  "inboundFull": "上り 越前花堂・福井方面",
  "outboundFull": "下り 越前大野・九頭竜湖方面",
  "inboundShort": "上り（福井方面）",
  "outboundShort": "下り（九頭竜湖方面）"
},
  stations: JR_ETSUMI_HOKU_STATIONS,
  trackSegments: [],
  trainTypes: JR_ETSUMI_HOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
