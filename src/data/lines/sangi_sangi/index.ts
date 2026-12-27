import type { LineDefinition } from '../../../types';
import { SANGI_SANGI_STATIONS } from './stations';
import { SANGI_SANGI_TRAIN_TYPES } from './trainTypes';

export const sangiSangiLine: LineDefinition = {
  id: 'sangi_sangi',
  name: '三岐鉄道三岐線',
  shortName: '三岐線',
  operator: '三岐鉄道',
  area: 'tokai',
  lineColor: '#f39800',
  accentColor: '#1e3a8a',
  defaultCars: 3,
  defaultBounds: [[34.9933,136.4648],[35.183,136.663]],
  directionNames: {
  "inbound": "近鉄富田方面",
  "outbound": "西藤原方面",
  "inboundFull": "上り 近鉄富田方面",
  "outboundFull": "下り 西藤原方面",
  "inboundShort": "上り（近鉄富田方面）",
  "outboundShort": "下り（西藤原方面）"
},
  stations: SANGI_SANGI_STATIONS,
  trackSegments: [],
  trainTypes: SANGI_SANGI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
