import type { LineDefinition } from '../../../types';
import { JR_SANYO_ITOZAKI_IWAKUNI_STATIONS } from './stations';
import { JR_SANYO_ITOZAKI_IWAKUNI_TRAIN_TYPES } from './trainTypes';

export const jrSanyoItozakiIwakuniLine: LineDefinition = {
  id: 'jr_sanyo_itozaki_iwakuni',
  name: 'JR山陽本線（糸崎～岩国）',
  shortName: '山陽本線（糸崎～岩国）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 4,
  defaultBounds: [[34.1479,132.1528],[34.4931,133.1755]],
  directionNames: {
  "inbound": "糸崎・岡山方面",
  "outbound": "広島・岩国方面",
  "inboundFull": "西条・三原・糸崎・岡山方面",
  "outboundFull": "広島・宮島口・岩国方面",
  "inboundShort": "上り（糸崎方面）",
  "outboundShort": "下り（岩国方面）"
},
  stations: JR_SANYO_ITOZAKI_IWAKUNI_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANYO_ITOZAKI_IWAKUNI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
