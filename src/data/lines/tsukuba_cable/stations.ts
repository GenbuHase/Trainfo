import type { Station } from '../../../types';

export const TSUKUBA_CABLE_STATIONS: Station[] = [
  {
    "id": "TKC-01",
    "lineId": "tsukuba_cable",
    "number": 1,
    "name": "宮脇",
    "nameKana": 'みやわき',
    "nameEn": 'Miyawaki',
    "lat": 36.214604,
    "lng": 140.100119,
    "transfers": [],
    "address": "茨城県つくば市筑波",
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
    "id": "TKC-02",
    "lineId": "tsukuba_cable",
    "number": 2,
    "name": "筑波山頂",
    "nameKana": 'つくばさんちょう',
    "nameEn": 'Tsukubasancho',
    "lat": 36.225843,
    "lng": 140.100819,
    "transfers": [],
    "address": "茨城県つくば市筑波",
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
