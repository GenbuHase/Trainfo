import type { LineDefinition } from '../../../types';
import { OHMI_MAIN_STATIONS } from './stations';
import { OHMI_MAIN_TRAIN_TYPES } from './trainTypes';

export const ohmiMainLine: LineDefinition = {
  id: 'ohmi_main',
  name: '近江鉄道本線',
  shortName: '近江本線',
  operator: '近江鉄道',
  area: 'kansai',
  lineColor: '#0068b7',
  accentColor: '#0068b7',
  defaultCars: 2,
  defaultBounds: [[34.9232,136.1429],[35.3431,136.3012]],
  directionNames: {
  "inbound": "米原方面",
  "outbound": "八日市・貴生川方面",
  "inboundFull": "彦根・米原方面",
  "outboundFull": "八日市・日野・貴生川方面",
  "inboundShort": "上り（米原方面）",
  "outboundShort": "下り（貴生川方面）"
},
  stations: OHMI_MAIN_STATIONS,
  trackSegments: [],
  trainTypes: OHMI_MAIN_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
