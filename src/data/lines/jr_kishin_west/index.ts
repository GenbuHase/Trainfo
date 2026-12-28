import type { LineDefinition } from '../../../types';
import { JR_KISHIN_WEST_STATIONS } from './stations';
import { JR_KISHIN_WEST_TRAIN_TYPES } from './trainTypes';

export const jrKishinWestLine: LineDefinition = {
  id: 'jr_kishin_west',
  name: 'JR姫新線（上月～新見）',
  shortName: '姫新線（上月～新見）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[34.9735,133.3875],[35.0909,134.3918]],
  directionNames: {
  "inbound": "津山・上月方面",
  "outbound": "中国勝山・新見方面",
  "inboundFull": "津山・上月・佐用方面",
  "outboundFull": "久世・中国勝山・新見方面",
  "inboundShort": "上り（上月方面）",
  "outboundShort": "下り（新見方面）"
},
  stations: JR_KISHIN_WEST_STATIONS,
  trackSegments: [],
  trainTypes: JR_KISHIN_WEST_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
