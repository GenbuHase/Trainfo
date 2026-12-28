import type { LineDefinition } from '../../../types';
import { TOYAMA_CHITETSU_FUJIKOSHI_KAMIDAKI_STATIONS } from './stations';
import { TOYAMA_CHITETSU_FUJIKOSHI_KAMIDAKI_TRAIN_TYPES } from './trainTypes';

export const toyamaChitetsuFujikoshiKamidakiLine: LineDefinition = {
  id: 'toyama_chitetsu_fujikoshi_kamidaki',
  name: '富山地方鉄道不二越・上滝線',
  shortName: '不二越・上滝線',
  operator: '富山地方鉄道',
  area: 'hokuriku',
  lineColor: '#e65100',
  accentColor: '#e65100',
  defaultCars: 2,
  defaultBounds: [[36.5983,137.2105],[36.7069,137.3299]],
  directionNames: {
  "inbound": "稲荷町・電鉄富山方面",
  "outbound": "岩峅寺方面",
  "inboundFull": "上り 南富山・稲荷町・電鉄富山方面",
  "outboundFull": "下り 南富山・上滝・岩峅寺方面",
  "inboundShort": "上り（電鉄富山方面）",
  "outboundShort": "下り（岩峅寺方面）"
},
  stations: TOYAMA_CHITETSU_FUJIKOSHI_KAMIDAKI_STATIONS,
  trackSegments: [],
  trainTypes: TOYAMA_CHITETSU_FUJIKOSHI_KAMIDAKI_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
