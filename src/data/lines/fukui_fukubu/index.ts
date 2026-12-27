import type { LineDefinition } from '../../../types';
import { FUKUI_FUKUBU_STATIONS } from './stations';
import { FUKUI_FUKUBU_TRAIN_TYPES } from './trainTypes';

export const fukuiFukubuLine: LineDefinition = {
  id: 'fukui_fukubu',
  name: '福井鉄道福武線',
  shortName: '福武線',
  operator: '福井鉄道',
  area: 'hokuriku',
  lineColor: '#0073bc',
  accentColor: '#e65100',
  defaultCars: 1,
  defaultBounds: [[35.8927,136.1567],[36.0883,136.2321]],
  directionNames: {
  "inbound": "たけふ新方面",
  "outbound": "田原町・鷲塚針原方面",
  "inboundFull": "上り 鯖江・たけふ新方面",
  "outboundFull": "下り 福井駅・田原町・鷲塚針原方面",
  "inboundShort": "上り（たけふ新方面）",
  "outboundShort": "下り（田原町方面）"
},
  stations: FUKUI_FUKUBU_STATIONS,
  trackSegments: [],
  trainTypes: FUKUI_FUKUBU_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
