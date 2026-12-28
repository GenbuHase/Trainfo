import type { LineDefinition } from '../../../types';
import { HOKUTETSU_ISHIKAWA_STATIONS } from './stations';
import { HOKUTETSU_ISHIKAWA_TRAIN_TYPES } from './trainTypes';

export const hokutetsuIshikawaLine: LineDefinition = {
  id: 'hokutetsu_ishikawa',
  name: '北陸鉄道石川線',
  shortName: '石川線',
  operator: '北陸鉄道',
  area: 'hokuriku',
  lineColor: '#f39800',
  accentColor: '#009944',
  defaultCars: 2,
  defaultBounds: [[36.4422,136.6015],[36.5639,136.6544]],
  directionNames: {
  "inbound": "野町方面",
  "outbound": "鶴来方面",
  "inboundFull": "上り 新西金沢・野町方面",
  "outboundFull": "下り 鶴来方面",
  "inboundShort": "上り（野町方面）",
  "outboundShort": "下り（鶴来方面）"
},
  stations: HOKUTETSU_ISHIKAWA_STATIONS,
  trackSegments: [],
  trainTypes: HOKUTETSU_ISHIKAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
