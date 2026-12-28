import type { LineDefinition } from '../../../types';
import { SHINTETSU_ARIMA_STATIONS } from './stations';
import { SHINTETSU_ARIMA_TRAIN_TYPES } from './trainTypes';

export const shintetsuArimaLine: LineDefinition = {
  id: 'shintetsu_arima',
  name: '神戸電鉄有馬線',
  shortName: '有馬線',
  operator: '神戸電鉄',
  area: 'kansai',
  lineColor: '#e65100',
  accentColor: '#d32f2f',
  defaultCars: 4,
  defaultBounds: [[34.6693,135.1325],[34.8093,135.2562]],
  directionNames: {
  "inbound": "湊川・新開地方面",
  "outbound": "有馬口・有馬温泉・三田方面",
  "inboundFull": "鈴蘭台・湊川・新開地方面",
  "outboundFull": "谷上・有馬口・有馬温泉・三田方面",
  "inboundShort": "上り（新開地方面）",
  "outboundShort": "下り（有馬温泉方面）"
},
  stations: SHINTETSU_ARIMA_STATIONS,
  trackSegments: [],
  trainTypes: SHINTETSU_ARIMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
