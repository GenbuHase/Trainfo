import type { Station } from '../../../types';

export const TATEYAMA_CABLE_STATIONS: Station[] = [
  {
    "id": "TYC-01",
    "lineId": "tateyama_cable",
    "number": 1,
    "name": "立山",
    "nameKana": 'たてやま',
    "nameEn": 'Tateyama',
    "lat": 36.583333,
    "lng": 137.445428,
    "transfers": [
      "富山地方鉄道立山線"
    ],
    "address": '富山県中新川郡立山町芦峅寺2',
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
    "id": "TYC-02",
    "lineId": "tateyama_cable",
    "number": 2,
    "name": "美女平",
    "nameKana": 'びじょだいら',
    "nameEn": 'Bijodaira',
    "lat": 36.583347,
    "lng": 137.458597,
    "transfers": [],
    "address": '富山県中新川郡立山町芦峅寺69',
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
