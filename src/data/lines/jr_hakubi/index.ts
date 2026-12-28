import type { LineDefinition } from '../../../types';
import { JR_HAKUBI_STATIONS } from './stations';
import { JR_HAKUBI_TRAIN_TYPES } from './trainTypes';

export const jrHakubiLine: LineDefinition = {
  id: 'jr_hakubi',
  name: 'JR伯備線',
  shortName: '伯備線',
  operator: 'JR西日本',
  area: 'chugoku',
  lineColor: '#009944',
  accentColor: '#009944',
  defaultCars: 3,
  defaultBounds: [[34.5358,133.2865],[35.4959,133.8012]],
  directionNames: {
  "inbound": "倉敷・岡山方面",
  "outbound": "新見・米子方面",
  "inboundFull": "倉敷・岡山方面",
  "outboundFull": "総社・備中高梁・新見・米子・出雲市方面",
  "inboundShort": "上り（倉敷方面）",
  "outboundShort": "下り（伯耆大山方面）"
},
  stations: JR_HAKUBI_STATIONS,
  trackSegments: [],
  trainTypes: JR_HAKUBI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
