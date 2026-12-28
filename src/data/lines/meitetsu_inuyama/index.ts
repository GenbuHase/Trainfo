import type { LineDefinition } from '../../../types';
import { MEITETSU_INUYAMA_STATIONS } from './stations';
import { MEITETSU_INUYAMA_TRAIN_TYPES } from './trainTypes';

export const meitetsuInuyamaLine: LineDefinition = {
  id: 'meitetsu_inuyama',
  name: '名鉄犬山線',
  shortName: '犬山線',
  operator: '名古屋鉄道',
  area: 'tokai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 6,
  defaultBounds: [[35.173,136.8601],[35.4133,136.9569]],
  directionNames: {
  "inbound": "名鉄名古屋方面",
  "outbound": "岩倉・犬山・新鵜沼方面",
  "inboundFull": "上小田井・東枇杷島・名鉄名古屋方面",
  "outboundFull": "岩倉・犬山・新鵜沼・新可児方面",
  "inboundShort": "上り（名鉄名古屋方面）",
  "outboundShort": "下り（新鵜沼方面）"
},
  stations: MEITETSU_INUYAMA_STATIONS,
  trackSegments: [],
  trainTypes: MEITETSU_INUYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
