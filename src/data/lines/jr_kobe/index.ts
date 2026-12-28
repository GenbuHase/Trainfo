import type { LineDefinition } from '../../../types';
import { JR_KOBE_STATIONS } from './stations';
import { JR_KOBE_TRAIN_TYPES } from './trainTypes';

export const jrKobeLine: LineDefinition = {
  id: 'jr_kobe',
  name: 'JR神戸線',
  shortName: '神戸線',
  operator: 'JR西日本',
  lineColor: '#0072bc',
  accentColor: '#2980b9',
  defaultCars: 8,
  defaultBounds: [[34.6200,134.6600],[34.8600,135.5300]],
  directionNames: {
      "inbound": "大阪・京都方面",
      "outbound": "三ノ宮・神戸・姫路方面",
      "inboundFull": "上り 尼崎・大阪・京都方面",
      "outboundFull": "下り 芦屋・三ノ宮・神戸・姫路方面",
      "inboundShort": "上り（大阪方面）",
      "outboundShort": "下り（姫路方面）"
  },
  stations: JR_KOBE_STATIONS,
  trackSegments: [],
  trainTypes: JR_KOBE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
