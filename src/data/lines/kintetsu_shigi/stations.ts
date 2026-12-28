import type { Station } from '../../../types';

export const KINTETSU_SHIGI_STATIONS: Station[] = [
  {
    "id": "KJS-01",
    "stationNumber": "J12",
    "lineId": "kintetsu_shigi",
    "number": 1,
    "name": "河内山本",
    "nameKana": 'かわちやまもと',
    "nameEn": 'Kawachi-Yamamoto',
    "lat": 34.627957,
    "lng": 135.619335,
    "transfers": [
      "近鉄大阪線"
    ],
    "address": '大阪府八尾市山本町1丁目1-17',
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
    "id": "KJS-02",
    "stationNumber": "J13",
    "lineId": "kintetsu_shigi",
    "number": 2,
    "name": "服部川",
    "nameKana": 'はっとりがわ',
    "nameEn": 'Hattorigawa',
    "lat": 34.626343,
    "lng": 135.641346,
    "transfers": [],
    "address": '大阪府八尾市服部川7丁目258',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "KJS-03",
    "stationNumber": "J14",
    "lineId": "kintetsu_shigi",
    "number": 3,
    "name": "信貴山口",
    "nameKana": 'しぎさんぐち',
    "nameEn": 'Shigisanguchi',
    "lat": 34.619993,
    "lng": 135.642119,
    "transfers": [
      "近鉄西信貴ケーブル"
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
  }
];
