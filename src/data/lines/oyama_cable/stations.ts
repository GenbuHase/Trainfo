import type { Station } from '../../../types';

export const OYAMA_CABLE_STATIONS: Station[] = [
  {
    "id": "OYC-01",
    "lineId": "oyama_cable",
    "number": 1,
    "name": "大山ケーブル",
    "nameKana": "おおやまけーぶる",
    "nameEn": "Oyama Cable",
    "lat": 35.427966,
    "lng": 139.244472,
    "transfers": [],
    "address": "神奈川県伊勢原市大山",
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
    "id": "OYC-02",
    "lineId": "oyama_cable",
    "number": 2,
    "name": "大山寺",
    "nameKana": 'おおやまでら',
    "nameEn": 'Ooyamadera',
    "lat": 35.429639,
    "lng": 139.240953,
    "transfers": [],
    "address": '神奈川県伊勢原市大山723',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "OYC-03",
    "lineId": "oyama_cable",
    "number": 3,
    "name": "阿夫利神社",
    "nameKana": "あふりじんじゃ",
    "nameEn": "Afurijinja",
    "lat": 35.431472,
    "lng": 139.237923,
    "transfers": [],
    "address": "神奈川県伊勢原市大山",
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
