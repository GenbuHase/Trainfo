import type { Station } from '../../../types';

export const HANKYU_ITAMI_STATIONS: Station[] = [
  {
    "id": "HKIT-01",
    "stationNumber": "HK-06",
    "lineId": "hankyu_itami",
    "number": 1,
    "name": "塚口",
    "nameKana": 'つかぐち',
    "nameEn": 'Tsukaguchi',
    "lat": 34.752917,
    "lng": 135.416268,
    "transfers": [
      "阪急神戸本線"
    ],
    "address": '兵庫県尼崎市上坂部一丁目',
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
    "id": "HKIT-02",
    "stationNumber": "HK-18",
    "lineId": "hankyu_itami",
    "number": 2,
    "name": "稲野",
    "nameKana": 'いなの',
    "nameEn": 'Inano',
    "lat": 34.764867,
    "lng": 135.415635,
    "transfers": [],
    "address": '兵庫県伊丹市稲野町1丁目81',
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
    "id": "HKIT-03",
    "stationNumber": "HK-19",
    "lineId": "hankyu_itami",
    "number": 3,
    "name": "新伊丹",
    "nameKana": 'しんいたみ',
    "nameEn": 'Shinitami',
    "lat": 34.772637,
    "lng": 135.415574,
    "transfers": [],
    "address": '兵庫県伊丹市梅ノ木2丁目4-1',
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
    "id": "HKIT-04",
    "stationNumber": "HK-20",
    "lineId": "hankyu_itami",
    "number": 4,
    "name": "伊丹",
    "nameKana": 'いたみ',
    "nameEn": 'Itami',
    "lat": 34.779921,
    "lng": 135.41387,
    "transfers": [],
    "address": '兵庫県伊丹市伊丹一丁目',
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
