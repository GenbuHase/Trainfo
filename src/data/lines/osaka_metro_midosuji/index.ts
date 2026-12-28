import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_MIDOSUJI_STATIONS } from './stations';
import { OSAKA_METRO_MIDOSUJI_TRAIN_TYPES } from './trainTypes';

export const osakaMetroMidosujiLine: LineDefinition = {
  id: 'osaka_metro_midosuji',
  name: 'Osaka Metro御堂筋線',
  shortName: '御堂筋線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#e5171f',
  accentColor: '#e5171f',
  defaultCars: 10,
  defaultBounds: [[34.5401,135.4868],[34.7751,135.527]],
  directionNames: {
  "inbound": "江坂・箕面萱野方面",
  "outbound": "なかもず方面",
  "inboundFull": "新大阪・江坂・千里中央・箕面萱野方面",
  "outboundFull": "難波・天王寺・なかもず方面",
  "inboundShort": "上り（江坂方面）",
  "outboundShort": "下り（なかもず方面）"
},
  stations: OSAKA_METRO_MIDOSUJI_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_MIDOSUJI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
