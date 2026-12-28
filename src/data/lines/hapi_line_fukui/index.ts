import type { LineDefinition } from '../../../types';
import { HAPI_LINE_FUKUI_STATIONS } from './stations';
import { HAPI_LINE_FUKUI_TRAIN_TYPES } from './trainTypes';

export const hapiLineFukuiLine: LineDefinition = {
  id: 'hapi_line_fukui',
  name: 'ハピラインふくい線',
  shortName: 'ハピラインふくい',
  operator: 'ハピラインふくい',
  area: 'hokuriku',
  lineColor: '#e85298',
  accentColor: '#00a08e',
  defaultCars: 2,
  defaultBounds: [[35.5925,136.0573],[36.3529,136.3334]],
  directionNames: {
  "inbound": "敦賀方面",
  "outbound": "福井・大聖寺・金沢方面",
  "inboundFull": "上り 武生・敦賀方面",
  "outboundFull": "下り 福井・芦原温泉・大聖寺・金沢方面",
  "inboundShort": "上り（敦賀方面）",
  "outboundShort": "下り（大聖寺方面）"
},
  stations: HAPI_LINE_FUKUI_STATIONS,
  trackSegments: [],
  trainTypes: HAPI_LINE_FUKUI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
