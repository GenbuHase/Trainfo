import type { Station } from '../../../types';

export const HANKYU_KOYO_STATIONS: Station[] = [
  {
    "id": "HKKY-01",
    "stationNumber": "HK-09",
    "lineId": "hankyu_koyo",
    "number": 1,
    "name": "夙川",
    "nameKana": 'しゅくがわ',
    "nameEn": 'Shukugawa',
    "lat": 34.742258,
    "lng": 135.328158,
    "transfers": [
      "阪急神戸本線"
    ],
    "address": '兵庫県西宮市羽衣町9-1',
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
    "id": "HKKY-02",
    "stationNumber": "HK-29",
    "lineId": "hankyu_koyo",
    "number": 2,
    "name": "苦楽園口",
    "nameKana": 'くらくえんぐち',
    "nameEn": 'Kurakuenguchi',
    "lat": 34.750238,
    "lng": 135.328913,
    "transfers": [],
    "address": '兵庫県西宮市石刎町1',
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
    "id": "HKKY-03",
    "stationNumber": "HK-30",
    "lineId": "hankyu_koyo",
    "number": 3,
    "name": "甲陽園",
    "nameKana": 'こうようえん',
    "nameEn": 'Koyoen',
    "lat": 34.760838,
    "lng": 135.330113,
    "transfers": [],
    "address": '兵庫県西宮市甲陽園若江町7-19',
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
