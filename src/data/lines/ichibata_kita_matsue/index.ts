import type { LineDefinition } from '../../../types';
import { ICHIBATA_KITA_MATSUE_STATIONS } from './stations';
import { ICHIBATA_KITA_MATSUE_TRAIN_TYPES } from './trainTypes';

export const ichibataKitaMatsueLine: LineDefinition = {
  id: 'ichibata_kita_matsue',
  name: '一畑電車北松江線',
  shortName: '北松江線',
  operator: '一畑電車',
  area: 'chugoku',
  lineColor: '#e65100',
  accentColor: '#0073bc',
  defaultCars: 2,
  defaultBounds: [[35.3512,132.7354],[35.4909,133.0689]],
  directionNames: {
  "inbound": "電鉄出雲市方面",
  "outbound": "松江しんじ湖温泉方面",
  "inboundFull": "川跡・電鉄出雲市方面",
  "outboundFull": "雲州平田・松江しんじ湖温泉方面",
  "inboundShort": "上り（電鉄出雲市方面）",
  "outboundShort": "下り（松江しんじ湖温泉方面）"
},
  stations: ICHIBATA_KITA_MATSUE_STATIONS,
  trackSegments: [],
  trainTypes: ICHIBATA_KITA_MATSUE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
