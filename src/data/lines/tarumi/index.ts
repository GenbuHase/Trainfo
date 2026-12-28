import type { LineDefinition } from '../../../types';
import { TARUMI_STATIONS } from './stations';
import { TARUMI_TRAIN_TYPES } from './trainTypes';

export const tarumiLine: LineDefinition = {
  id: 'tarumi',
  name: '樽見鉄道樽見線',
  shortName: '樽見線',
  operator: '樽見鉄道',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[35.3456,136.6052],[35.6572,136.6842]],
  directionNames: {
  "inbound": "大垣方面",
  "outbound": "本巣・樽見方面",
  "inboundFull": "上り 大垣方面",
  "outboundFull": "下り 本巣・樽見方面",
  "inboundShort": "上り（大垣方面）",
  "outboundShort": "下り（樽見方面）"
},
  stations: TARUMI_STATIONS,
  trackSegments: [],
  trainTypes: TARUMI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
