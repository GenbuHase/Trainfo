import type { LineDefinition } from '../../../types';
import { HANKYU_IMAZU_SOUTH_STATIONS } from './stations';
import { HANKYU_IMAZU_SOUTH_TRAIN_TYPES } from './trainTypes';

export const hankyuImazuSouthLine: LineDefinition = {
  id: 'hankyu_imazu_south',
  name: '阪急今津線（南線）',
  shortName: '今津南線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 3,
  defaultBounds: [[34.722,135.3416],[34.7563,135.3666]],
  directionNames: {
  "inbound": "西宮北口方面",
  "outbound": "今津方面",
  "inboundFull": "西宮北口方面",
  "outboundFull": "今津方面",
  "inboundShort": "上り（西宮北口方面）",
  "outboundShort": "下り（今津方面）"
},
  stations: HANKYU_IMAZU_SOUTH_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_IMAZU_SOUTH_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
