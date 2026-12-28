import type { LineDefinition } from '../../../types';
import { SAGANO_SCENIC_STATIONS } from './stations';
import { SAGANO_SCENIC_TRAIN_TYPES } from './trainTypes';

export const saganoScenicLine: LineDefinition = {
  id: 'sagano_scenic',
  name: '嵯峨野観光線',
  shortName: '嵯峨野観光線',
  operator: '嵯峨野観光鉄道',
  area: 'kansai',
  lineColor: '#d32f2f',
  accentColor: '#ffcc00',
  defaultCars: 5,
  defaultBounds: [[35.0031,135.5968],[35.0359,135.6906]],
  directionNames: {
  "inbound": "トロッコ嵯峨方面",
  "outbound": "トロッコ亀岡方面",
  "inboundFull": "トロッコ嵐山・トロッコ嵯峨方面",
  "outboundFull": "トロッコ保津峡・トロッコ亀岡方面",
  "inboundShort": "上り（トロッコ嵯峨方面）",
  "outboundShort": "下り（トロッコ亀岡方面）"
},
  stations: SAGANO_SCENIC_STATIONS,
  trackSegments: [],
  trainTypes: SAGANO_SCENIC_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
