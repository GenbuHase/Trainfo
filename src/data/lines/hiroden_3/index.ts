import type { LineDefinition } from '../../../types';
import { HIRODEN_3_STATIONS } from './stations';
import { HIRODEN_3_TRAIN_TYPES } from './trainTypes';

export const hiroden3Line: LineDefinition = {
  id: 'hiroden_3',
  name: '広島電鉄3号線',
  shortName: '広電3号線',
  operator: '広島電鉄',
  area: 'chugoku',
  lineColor: '#007f4e',
  accentColor: '#ffcc00',
  defaultCars: 1,
  defaultBounds: [[34.3564,132.4178],[34.4069,132.4748]],
  directionNames: {
  "inbound": "広電西広島方面",
  "outbound": "宇品二丁目・広島港方面",
  "inboundFull": "広電西広島方面",
  "outboundFull": "紙屋町西・市役所前・宇品二丁目方面",
  "inboundShort": "上り（広電西広島方面）",
  "outboundShort": "下り（宇品二丁目方面）"
},
  stations: HIRODEN_3_STATIONS,
  trackSegments: [],
  trainTypes: HIRODEN_3_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
