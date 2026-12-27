import type { Station } from '../../../types';

export const KEIFUKU_EIZAN_CABLE_STATIONS: Station[] = [
  {
    "id": "EZC-01",
    "lineId": "keifuku_eizan_cable",
    "number": 1,
    "name": "ケーブル八瀬",
    "nameKana": "けーぶるやせ",
    "nameEn": "Cable Yase",
    "lat": 35.066933,
    "lng": 135.808717,
    "transfers": [
      "叡山電鉄叡山本線"
    ],
    "address": "京都府京都市左京区上高野東山",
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
    "id": "EZC-02",
    "lineId": "keifuku_eizan_cable",
    "number": 2,
    "name": "ケーブル比叡",
    "nameKana": "けーぶるひえい",
    "nameEn": "Cable Hiei",
    "lat": 35.064226,
    "lng": 135.822303,
    "transfers": [],
    "address": "京都府京都市左京区修学院尺羅ヶ谷四明ヶ嶽",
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
