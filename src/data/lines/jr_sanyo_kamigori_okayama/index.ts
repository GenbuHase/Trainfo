import type { LineDefinition } from '../../../types';
import { JR_SANYO_KAMIGORI_OKAYAMA_STATIONS } from './stations';
import { JR_SANYO_KAMIGORI_OKAYAMA_TRAIN_TYPES } from './trainTypes';

export const jrSanyoKamigoriOkayamaLine: LineDefinition = {
  id: 'jr_sanyo_kamigori_okayama',
  name: 'JR山陽本線（上郡～岡山）',
  shortName: '山陽本線（上郡～岡山）',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#88c542',
  accentColor: '#88c542',
  defaultCars: 4,
  defaultBounds: [[34.6508,133.8834],[34.8821,134.3884]],
  directionNames: {
  "inbound": "上郡・姫路方面",
  "outbound": "岡山方面",
  "inboundFull": "和気・上郡・姫路方面",
  "outboundFull": "東岡山・岡山方面",
  "inboundShort": "上り（上郡方面）",
  "outboundShort": "下り（岡山方面）"
},
  stations: JR_SANYO_KAMIGORI_OKAYAMA_STATIONS,
  trackSegments: [],
  trainTypes: JR_SANYO_KAMIGORI_OKAYAMA_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
