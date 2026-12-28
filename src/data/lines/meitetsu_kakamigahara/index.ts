import type { LineDefinition } from '../../../types';
import { MEITETSU_KAKAMIGAHARA_STATIONS } from './stations';
import { MEITETSU_KAKAMIGAHARA_TRAIN_TYPES } from './trainTypes';

export const meitetsuKakamigaharaLine: LineDefinition = {
  id: 'meitetsu_kakamigahara',
  name: '名鉄各務原線',
  shortName: '各務原線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 4,
  defaultBounds: [[35.3867,136.7454],[35.4215,136.959]],
  directionNames: {
  "inbound": "新鵜沼・犬山方面",
  "outbound": "名鉄岐阜方面",
  "inboundFull": "新鵜沼・犬山・名鉄名古屋方面",
  "outboundFull": "名鉄岐阜方面",
  "inboundShort": "上り（新鵜沼方面）",
  "outboundShort": "下り（名鉄岐阜方面）"
},
  stations: MEITETSU_KAKAMIGAHARA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_KAKAMIGAHARA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
