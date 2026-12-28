import type { LineDefinition } from '../../../types';
import { EIDEN_KURAMA_STATIONS } from './stations';
import { EIDEN_KURAMA_TRAIN_TYPES } from './trainTypes';

export const eidenKuramaLine: LineDefinition = {
  id: 'eiden_kurama',
  name: '叡山電鉄鞍馬線',
  shortName: '鞍馬線',
  operator: '叡山電鉄',
  area: 'kansai',
  lineColor: '#007f4e',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[35.0482,135.753],[35.1229,135.8024]],
  directionNames: {
  "inbound": "宝ケ池・出町柳方面",
  "outbound": "鞍馬方面",
  "inboundFull": "宝ケ池・出町柳方面",
  "outboundFull": "岩倉・市原・鞍馬方面",
  "inboundShort": "上り（出町柳方面）",
  "outboundShort": "下り（鞍馬方面）"
},
  stations: EIDEN_KURAMA_STATIONS,
  trackSegments: [],
  trainTypes: EIDEN_KURAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
