import type { Station } from '../../../types';

export const SEIKAN_TUNNEL_CABLE_STATIONS: Station[] = [
  {
    "id": "STC-01",
    "lineId": "seikan_tunnel_cable",
    "number": 1,
    "name": "青函トンネル記念館",
    "nameKana": "せいかんとんねるきねんかん",
    "nameEn": 'Seikan Tunnel Museum',
    "lat": 41.254036,
    "lng": 140.347171,
    "transfers": [],
    "address": "青森県東津軽郡外ヶ浜町三厩龍浜",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
    "isMajor": true,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": true,
      "ticketOffice": true
    }
  },
  {
    "id": "STC-02",
    "lineId": "seikan_tunnel_cable",
    "number": 2,
    "name": "体験坑道",
    "nameKana": "たいけんこうどう",
    "nameEn": 'Experience Tunnel',
    "lat": 41.256716,
    "lng": 140.347691,
    "transfers": [],
    "address": "青森県東津軽郡外ヶ浜町三厩龍浜",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
    "isMajor": true,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": true,
      "ticketOffice": true
    }
  }
];
