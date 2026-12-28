import type { LineDefinition } from '../../../types';
import { SANGI_HOKUSEI_STATIONS } from './stations';
import { SANGI_HOKUSEI_TRAIN_TYPES } from './trainTypes';

export const sangiHokuseiLine: LineDefinition = {
  id: 'sangi_hokusei',
  name: '三岐鉄道北勢線',
  shortName: '北勢線',
  operator: '三岐鉄道',
  area: 'tokai',
  lineColor: '#ffcc00',
  accentColor: '#1e3a8a',
  defaultCars: 4,
  defaultBounds: [[35.0496,136.5061],[35.1562,136.6973]],
  directionNames: {
  "inbound": "西桑名方面",
  "outbound": "阿下喜方面",
  "inboundFull": "上り 西桑名方面",
  "outboundFull": "下り 楚原・阿下喜方面",
  "inboundShort": "上り（西桑名方面）",
  "outboundShort": "下り（阿下喜方面）"
},
  stations: SANGI_HOKUSEI_STATIONS,
  trackSegments: [],
  trainTypes: SANGI_HOKUSEI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
