import type { LineDefinition } from '../../../types';
import { WAKAYAMA_KISHIGAWA_STATIONS } from './stations';
import { WAKAYAMA_KISHIGAWA_TRAIN_TYPES } from './trainTypes';

export const wakayamaKishigawaLine: LineDefinition = {
  id: 'wakayama_kishigawa',
  name: '和歌山電鐵貴志川線',
  shortName: '貴志川線',
  operator: '和歌山電鐵',
  area: 'kansai',
  lineColor: '#d32f2f',
  accentColor: '#f39800',
  defaultCars: 2,
  defaultBounds: [[34.1934,135.1817],[34.2422,135.322]],
  directionNames: {
  "inbound": "和歌山方面",
  "outbound": "伊太祈曽・貴志方面",
  "inboundFull": "和歌山方面",
  "outboundFull": "伊太祈曽・貴志方面",
  "inboundShort": "上り（和歌山方面）",
  "outboundShort": "下り（貴志方面）"
},
  stations: WAKAYAMA_KISHIGAWA_STATIONS,
  trackSegments: [],
  trainTypes: WAKAYAMA_KISHIGAWA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
