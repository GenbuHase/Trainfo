import type { LineDefinition } from '../../../types';
import { JR_KIBI_STATIONS } from './stations';
import { JR_KIBI_TRAIN_TYPES } from './trainTypes';

export const jrKibiLine: LineDefinition = {
  id: 'jr_kibi',
  name: 'JR吉備線（桃太郎線）',
  shortName: '桃太郎線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#e44d93',
  accentColor: '#e44d93',
  defaultCars: 2,
  defaultBounds: [[34.6529,133.7236],[34.7081,133.9326]],
  directionNames: {
  "inbound": "岡山方面",
  "outbound": "総社方面",
  "inboundFull": "備中高松・岡山方面",
  "outboundFull": "備中高松・総社方面",
  "inboundShort": "上り（岡山方面）",
  "outboundShort": "下り（総社方面）"
},
  stations: JR_KIBI_STATIONS,
  trackSegments: [],
  trainTypes: JR_KIBI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
