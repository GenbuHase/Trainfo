import type { LineDefinition } from '../../../types';
import { OSAKA_METRO_SENNICHIMAE_STATIONS } from './stations';
import { OSAKA_METRO_SENNICHIMAE_TRAIN_TYPES } from './trainTypes';

export const osakaMetroSennichimaeLine: LineDefinition = {
  id: 'osaka_metro_sennichimae',
  name: 'Osaka Metro千日前線',
  shortName: '千日前線',
  operator: 'Osaka Metro',
  area: 'kansai',
  lineColor: '#e44d93',
  accentColor: '#e44d93',
  defaultCars: 4,
  defaultBounds: [[34.6325,135.4649],[34.7044,135.5663]],
  directionNames: {
  "inbound": "野田阪神方面",
  "outbound": "南巽方面",
  "inboundFull": "なんば・阿波座・野田阪神方面",
  "outboundFull": "鶴橋・今里・南巽方面",
  "inboundShort": "上り（野田阪神方面）",
  "outboundShort": "下り（南巽方面）"
},
  stations: OSAKA_METRO_SENNICHIMAE_STATIONS,
  trackSegments: [],
  trainTypes: OSAKA_METRO_SENNICHIMAE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
