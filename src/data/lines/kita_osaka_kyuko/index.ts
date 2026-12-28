import type { LineDefinition } from '../../../types';
import { KITA_OSAKA_KYUKO_STATIONS } from './stations';
import { KITA_OSAKA_KYUKO_TRAIN_TYPES } from './trainTypes';

export const kitaOsakaKyukoLine: LineDefinition = {
  id: 'kita_osaka_kyuko',
  name: '北大阪急行南北線',
  shortName: '北大阪急行',
  operator: '北大阪急行電鉄',
  area: 'kansai',
  lineColor: '#8d5025',
  accentColor: '#e5171f',
  defaultCars: 10,
  defaultBounds: [[34.7489,135.479],[34.8414,135.5073]],
  directionNames: {
  "inbound": "箕面萱野方面",
  "outbound": "江坂・なかもず方面",
  "inboundFull": "千里中央・箕面萱野方面",
  "outboundFull": "江坂・梅田・なかもず方面",
  "inboundShort": "上り（箕面萱野方面）",
  "outboundShort": "下り（江坂方面）"
},
  stations: KITA_OSAKA_KYUKO_STATIONS,
  trackSegments: [],
  trainTypes: KITA_OSAKA_KYUKO_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
