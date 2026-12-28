import type { Station } from '../../../types';

export const MITAKE_CABLE_STATIONS: Station[] = [
  {
    "id": "MTC-01",
    "lineId": "mitake_cable",
    "number": 1,
    "name": "滝本",
    "nameKana": 'たきもと',
    "nameEn": 'Takimoto',
    "lat": 35.796004,
    "lng": 139.161343,
    "transfers": [],
    "address": "東京都青梅市御岳",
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
    "id": "MTC-02",
    "lineId": "mitake_cable",
    "number": 2,
    "name": "御岳山",
    "nameKana": 'みたけさん',
    "nameEn": 'Mount Mitake',
    "lat": 35.789715,
    "lng": 139.15364,
    "transfers": [],
    "address": "東京都青梅市御岳山",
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
