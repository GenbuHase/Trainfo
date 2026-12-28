import type { Station } from '../../../types';

export const KINTETSU_NISHISHIGI_CABLE_STATIONS: Station[] = [
  {
    "id": "KYS-01",
    "stationNumber": "Z14",
    "lineId": "kintetsu_nishishigi_cable",
    "number": 1,
    "name": "信貴山口",
    "nameKana": 'しぎさんぐち',
    "nameEn": 'Shigisanguchi',
    "lat": 34.619993,
    "lng": 135.642119,
    "transfers": [
      "近鉄信貴線"
    ],
    "address": '大阪府八尾市黒谷6丁目154',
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
    "id": "KYS-02",
    "stationNumber": "Z15",
    "lineId": "kintetsu_nishishigi_cable",
    "number": 2,
    "name": "高安山",
    "nameKana": 'たかやすやま',
    "nameEn": 'Takayasuyama',
    "lat": 34.613907,
    "lng": 135.653713,
    "transfers": [],
    "address": '大阪府八尾市大字郡川729-1',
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
