import type { LineDefinition } from '../../../types';
import { NAGARAGAWA_STATIONS } from './stations';
import { NAGARAGAWA_TRAIN_TYPES } from './trainTypes';

export const nagaragawaLine: LineDefinition = {
  id: 'nagaragawa',
  name: '長良川鉄道越美南線',
  shortName: '長良川鉄道',
  operator: '長良川鉄道',
  area: 'tokai',
  lineColor: '#d32f2f',
  accentColor: '#0073bc',
  defaultCars: 1,
  defaultBounds: [[35.4077,136.8177],[35.9573,137.0345]],
  directionNames: {
  "inbound": "美濃太田方面",
  "outbound": "関・郡上八幡・北濃方面",
  "inboundFull": "上り 美濃太田方面",
  "outboundFull": "下り 郡上八幡・美濃白鳥・北濃方面",
  "inboundShort": "上り（美濃太田方面）",
  "outboundShort": "下り（北濃方面）"
},
  stations: NAGARAGAWA_STATIONS,
  trackSegments: [],
  trainTypes: NAGARAGAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
