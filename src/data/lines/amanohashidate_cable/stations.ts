import type { Station } from '../../../types';

export const AMANOHASHIDATE_CABLE_STATIONS: Station[] = [
  {
    "id": "AMC-01",
    "lineId": "amanohashidate_cable",
    "number": 1,
    "name": "府中",
    "nameKana": 'ふちゅう',
    "nameEn": 'Fuchū',
    "lat": 35.583204,
    "lng": 135.195307,
    "transfers": [],
    "address": '京都府宮津市字大垣75',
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
    "id": "AMC-02",
    "lineId": "amanohashidate_cable",
    "number": 2,
    "name": "傘松",
    "nameKana": 'かさまつ',
    "nameEn": 'Kasamatsu',
    "lat": 35.586493,
    "lng": 135.195905,
    "transfers": [],
    "address": '京都府宮津市字大垣19',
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
