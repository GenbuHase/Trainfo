import type { Station } from '../../../types';

export const KEIHAN_CABLE_STATIONS: Station[] = [
  {
    "id": "KHC-01",
    "stationNumber": "KH80",
    "lineId": "keihan_cable",
    "number": 1,
    "name": "ケーブル八幡宮口",
    "nameKana": 'けーぶるはちまんぐうぐち',
    "nameEn": 'Cable-Hachimangu-guchi',
    "lat": 34.8845,
    "lng": 135.699461,
    "transfers": [
      "京阪本線"
    ],
    "address": '京都府八幡市八幡高坊2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "KHC-02",
    "stationNumber": "KH81",
    "lineId": "keihan_cable",
    "number": 2,
    "name": "ケーブル八幡宮山上",
    "nameKana": 'けーぶるはちまんぐうさんじょう',
    "nameEn": 'Cable-hachimangu-sanjo Station',
    "lat": 34.881081,
    "lng": 135.699809,
    "transfers": [],
    "address": '京都府八幡市八幡平ノ山85-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
