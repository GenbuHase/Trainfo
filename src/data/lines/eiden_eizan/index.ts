import type { LineDefinition } from '../../../types';
import { EIDEN_EIZAN_STATIONS } from './stations';
import { EIDEN_EIZAN_TRAIN_TYPES } from './trainTypes';

export const eidenEizanLine: LineDefinition = {
  id: 'eiden_eizan',
  name: '叡山電鉄叡山本線',
  shortName: '叡山本線',
  operator: '叡山電鉄',
  area: 'kansai',
  lineColor: '#007f4e',
  accentColor: '#007f4e',
  defaultCars: 2,
  defaultBounds: [[35.0206,135.7633],[35.0752,135.8185]],
  directionNames: {
  "inbound": "出町柳方面",
  "outbound": "八瀬比叡山口方面",
  "inboundFull": "出町柳方面",
  "outboundFull": "宝ケ池・八瀬比叡山口方面",
  "inboundShort": "上り（出町柳方面）",
  "outboundShort": "下り（八瀬比叡山口方面）"
},
  stations: EIDEN_EIZAN_STATIONS,
  trackSegments: [],
  trainTypes: EIDEN_EIZAN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
