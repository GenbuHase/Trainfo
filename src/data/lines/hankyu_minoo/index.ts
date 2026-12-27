import type { LineDefinition } from '../../../types';
import { HANKYU_MINOO_STATIONS } from './stations';
import { HANKYU_MINOO_TRAIN_TYPES } from './trainTypes';

export const hankyuMinooLine: LineDefinition = {
  id: 'hankyu_minoo',
  name: '阪急箕面線',
  shortName: '箕面線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 4,
  defaultBounds: [[34.7981,135.4358],[34.8448,135.4782]],
  directionNames: {
  "inbound": "石橋阪大前方面",
  "outbound": "箕面方面",
  "inboundFull": "石橋阪大前・大阪梅田方面",
  "outboundFull": "箕面方面",
  "inboundShort": "上り（石橋阪大前方面）",
  "outboundShort": "下り（箕面方面）"
},
  stations: HANKYU_MINOO_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_MINOO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
