import type { Station } from '../../../types';

export const HANKYU_IMAZU_SOUTH_STATIONS: Station[] = [
  {
    "id": "HKIS-01",
    "stationNumber": "HK-08",
    "lineId": "hankyu_imazu_south",
    "number": 1,
    "name": "西宮北口",
    "nameKana": 'にしのみやきたぐち',
    "nameEn": 'Nishinomiya-Kitaguchi',
    "lat": 34.746306,
    "lng": 135.356614,
    "transfers": [
      "阪急神戸本線",
      "阪急今津線（北線）"
    ],
    "address": '兵庫県西宮市高松町6-20',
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
    "id": "HKIS-02",
    "stationNumber": "HK-22",
    "lineId": "hankyu_imazu_south",
    "number": 2,
    "name": "阪神国道",
    "nameKana": 'はんしんこくどう',
    "nameEn": 'Hanshin-Kokudō',
    "lat": 34.737376,
    "lng": 135.354816,
    "transfers": [],
    "address": '兵庫県西宮市津門大塚町8-18',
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
    "id": "HKIS-03",
    "stationNumber": "HK-21",
    "lineId": "hankyu_imazu_south",
    "number": 3,
    "name": "今津",
    "nameKana": 'いまづ',
    "nameEn": 'Imazu',
    "lat": 34.732044,
    "lng": 135.351572,
    "transfers": [
      "阪神本線"
    ],
    "address": '兵庫県西宮市今津曙町1',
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
