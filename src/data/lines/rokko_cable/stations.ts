import type { Station } from '../../../types';

export const ROKKO_CABLE_STATIONS: Station[] = [
  {
    "id": "RKC-01",
    "lineId": "rokko_cable",
    "number": 1,
    "name": "六甲ケーブル下",
    "nameKana": 'ろっこうけーぶるした',
    "nameEn": 'Rokko Cable Shita',
    "lat": 34.737299,
    "lng": 135.233519,
    "transfers": [],
    "address": '兵庫県神戸市灘区高羽字西山8-2',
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
    "id": "RKC-02",
    "lineId": "rokko_cable",
    "number": 2,
    "name": "六甲山上",
    "nameKana": 'ろっこうさんじょう',
    "nameEn": 'Rokko Sanjo',
    "lat": 34.75192,
    "lng": 135.236914,
    "transfers": [],
    "address": '兵庫県神戸市灘区六甲山町一ケ谷1-32',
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
