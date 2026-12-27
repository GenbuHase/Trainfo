import type { LineDefinition } from '../../../types';
import { IGA_RAILWAY_STATIONS } from './stations';
import { IGA_RAILWAY_TRAIN_TYPES } from './trainTypes';

export const igaRailwayLine: LineDefinition = {
  id: 'iga_railway',
  name: '伊賀鉄道伊賀線',
  shortName: '伊賀線',
  operator: '伊賀鉄道',
  area: 'tokai',
  lineColor: '#0073bc',
  accentColor: '#2e7d32',
  defaultCars: 2,
  defaultBounds: [[34.6638,136.106],[34.799,136.1709]],
  directionNames: {
  "inbound": "伊賀上野方面",
  "outbound": "伊賀神戸方面",
  "inboundFull": "上り 上野市・伊賀上野方面",
  "outboundFull": "下り 上野市・伊賀神戸方面",
  "inboundShort": "上り（伊賀上野方面）",
  "outboundShort": "下り（伊賀神戸方面）"
},
  stations: IGA_RAILWAY_STATIONS,
  trackSegments: [],
  trainTypes: IGA_RAILWAY_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
