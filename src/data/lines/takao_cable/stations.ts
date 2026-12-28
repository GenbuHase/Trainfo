import type { Station } from '../../../types';

export const TAKAO_CABLE_STATIONS: Station[] = [
  {
    "id": "TAC-01",
    "lineId": "takao_cable",
    "number": 1,
    "name": "清滝",
    "nameKana": 'きよたき',
    "nameEn": 'Kiyotaki',
    "lat": 35.631103,
    "lng": 139.266868,
    "transfers": [
      "京王高尾線"
    ],
    "address": '東京都八王子市高尾町2205',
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
    "id": "TAC-02",
    "lineId": "takao_cable",
    "number": 2,
    "name": "高尾山",
    "nameKana": 'たかおさん',
    "nameEn": 'Takaosan',
    "lat": 35.6311,
    "lng": 139.256193,
    "transfers": [],
    "address": '東京都八王子市高尾町2181',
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
