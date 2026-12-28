import type { Station } from '../../../types';

export const JUKKOKU_CABLE_STATIONS: Station[] = [
  {
    "id": "JKK-01",
    "lineId": "jukkoku_cable",
    "number": 1,
    "name": "十国登り口",
    "nameKana": "じゅっこくのぼりぐち",
    "nameEn": 'Jukkoku-noboriguchi',
    "lat": 35.127692,
    "lng": 139.037635,
    "transfers": [],
    "address": "静岡県田方郡函南町桑原1400-20",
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
    "id": "JKK-02",
    "lineId": "jukkoku_cable",
    "number": 2,
    "name": "十国峠",
    "nameKana": 'じゅっこくとうげ',
    "nameEn": 'Jukkoku Pass',
    "lat": 35.127726,
    "lng": 139.040856,
    "transfers": [],
    "address": "静岡県田方郡函南町桑原1400-20",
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
