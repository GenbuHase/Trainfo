import type { LineDefinition } from '../../../types';
import { HANKYU_ARASHIYAMA_STATIONS } from './stations';
import { HANKYU_ARASHIYAMA_TRAIN_TYPES } from './trainTypes';

export const hankyuArashiyamaLine: LineDefinition = {
  id: 'hankyu_arashiyama',
  name: '阪急嵐山線',
  shortName: '嵐山線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 4,
  defaultBounds: [[34.9694,135.6719],[35.02,135.7132]],
  directionNames: {
  "inbound": "桂方面",
  "outbound": "嵐山方面",
  "inboundFull": "桂・京都河原町・大阪梅田方面",
  "outboundFull": "嵐山方面",
  "inboundShort": "上り（桂方面）",
  "outboundShort": "下り（嵐山方面）"
},
  stations: HANKYU_ARASHIYAMA_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_ARASHIYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
