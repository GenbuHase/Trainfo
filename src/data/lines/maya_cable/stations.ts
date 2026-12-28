import type { Station } from '../../../types';

export const MAYA_CABLE_STATIONS: Station[] = [
  {
    "id": "MYC-01",
    "lineId": "maya_cable",
    "number": 1,
    "name": "摩耶ケーブル",
    "nameKana": 'まやけーぶる',
    "nameEn": 'Maya Cable',
    "lat": 34.719954,
    "lng": 135.216099,
    "transfers": [],
    "address": '兵庫県神戸市灘区箕岡通4丁目3-1',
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
    "id": "MYC-02",
    "lineId": "maya_cable",
    "number": 2,
    "name": "虹の駅",
    "nameKana": "にじのえき",
    "nameEn": 'Nijinoeki',
    "lat": 34.727325,
    "lng": 135.212148,
    "transfers": [],
    "address": "兵庫県神戸市灘区摩耶山町",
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
