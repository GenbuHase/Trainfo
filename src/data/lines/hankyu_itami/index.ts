import type { LineDefinition } from '../../../types';
import { HANKYU_ITAMI_STATIONS } from './stations';
import { HANKYU_ITAMI_TRAIN_TYPES } from './trainTypes';

export const hankyuItamiLine: LineDefinition = {
  id: 'hankyu_itami',
  name: '阪急伊丹線',
  shortName: '伊丹線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 4,
  defaultBounds: [[34.7429,135.4039],[34.7899,135.4263]],
  directionNames: {
  "inbound": "塚口方面",
  "outbound": "伊丹方面",
  "inboundFull": "塚口・大阪梅田方面",
  "outboundFull": "伊丹方面",
  "inboundShort": "上り（塚口方面）",
  "outboundShort": "下り（伊丹方面）"
},
  stations: HANKYU_ITAMI_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_ITAMI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
