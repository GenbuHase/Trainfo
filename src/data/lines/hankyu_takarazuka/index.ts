import type { LineDefinition } from '../../../types';
import { HANKYU_TAKARAZUKA_STATIONS } from './stations';
import { HANKYU_TAKARAZUKA_TRAIN_TYPES } from './trainTypes';

export const hankyuTakarazukaLine: LineDefinition = {
  id: 'hankyu_takarazuka',
  name: '阪急宝塚本線',
  shortName: '宝塚本線',
  operator: '阪急電鉄',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 8,
  defaultBounds: [[34.6954,135.3273],[34.8375,135.511]],
  directionNames: {
  "inbound": "大阪梅田方面",
  "outbound": "川西能勢口・宝塚方面",
  "inboundFull": "十三・大阪梅田方面",
  "outboundFull": "石橋阪大前・川西能勢口・宝塚方面",
  "inboundShort": "上り（大阪梅田方面）",
  "outboundShort": "下り（宝塚方面）"
},
  stations: HANKYU_TAKARAZUKA_STATIONS,
  trackSegments: [],
  trainTypes: HANKYU_TAKARAZUKA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
