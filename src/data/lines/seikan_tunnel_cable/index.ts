import type { LineDefinition } from '../../../types';
import { SEIKAN_TUNNEL_CABLE_STATIONS } from './stations';
import { SEIKAN_TUNNEL_CABLE_TRAIN_TYPES } from './trainTypes';

export const seikanTunnelCableLine: LineDefinition = {
  id: 'seikan_tunnel_cable',
  name: '青函トンネル竜飛斜坑線',
  shortName: '竜飛斜坑線',
  operator: '青函トンネル記念館',
  area: 'tohoku',
  lineColor: '#005bac',
  accentColor: '#00a0e9',
  defaultCars: 1,
  defaultBounds: [[41.244,140.3372],[41.2667,140.3577]],
  directionNames: {
  "inbound": "青函トンネル記念館方面",
  "outbound": "体験坑道方面",
  "inboundFull": "上り 青函トンネル記念館方面",
  "outboundFull": "下り 体験坑道方面",
  "inboundShort": "上り（記念館方面）",
  "outboundShort": "下り（体験坑道方面）"
},
  stations: SEIKAN_TUNNEL_CABLE_STATIONS,
  trackSegments: [],
  trainTypes: SEIKAN_TUNNEL_CABLE_TRAIN_TYPES,
  stationTimetables: { weekday: {}, holiday: {} },
  globalTimetable: [],
};
