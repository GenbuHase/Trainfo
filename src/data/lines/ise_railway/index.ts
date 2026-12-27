import type { LineDefinition } from '../../../types';
import { ISE_RAILWAY_STATIONS } from './stations';
import { ISE_RAILWAY_TRAIN_TYPES } from './trainTypes';

export const iseRailwayLine: LineDefinition = {
  id: 'ise_railway',
  name: '伊勢鉄道伊勢線',
  shortName: '伊勢鉄道',
  operator: '伊勢鉄道',
  area: 'tokai',
  lineColor: '#e65100',
  accentColor: '#0073bc',
  defaultCars: 1,
  defaultBounds: [[34.7198,136.5002],[34.925,136.609]],
  directionNames: {
  "inbound": "四日市・名古屋方面",
  "outbound": "津・松阪方面",
  "inboundFull": "上り 河原田・四日市・名古屋方面",
  "outboundFull": "下り 津・松阪・新宮・鳥羽方面",
  "inboundShort": "上り（名古屋方面）",
  "outboundShort": "下り（津方面）"
},
  stations: ISE_RAILWAY_STATIONS,
  trackSegments: [],
  trainTypes: ISE_RAILWAY_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
