import type { LineDefinition } from '../../../types';
import { NANKAI_SEMBOKU_STATIONS } from './stations';
import { NANKAI_SEMBOKU_TRAIN_TYPES } from './trainTypes';

export const nankaiSembokuLine: LineDefinition = {
  id: 'nankai_semboku',
  name: '南海泉北線',
  shortName: '泉北線',
  operator: '南海電気鉄道',
  area: 'kansai',
  lineColor: '#0073bc',
  accentColor: '#0073bc',
  defaultCars: 6,
  defaultBounds: [[34.4514,135.4462],[34.5663,135.5217]],
  directionNames: {
  "inbound": "中百舌鳥・難波方面",
  "outbound": "和泉中央方面",
  "inboundFull": "中百舌鳥・天下茶屋・難波方面",
  "outboundFull": "光明池・和泉中央方面",
  "inboundShort": "上り（中百舌鳥方面）",
  "outboundShort": "下り（和泉中央方面）"
},
  stations: NANKAI_SEMBOKU_STATIONS,
  trackSegments: [],
  trainTypes: NANKAI_SEMBOKU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
