import type { Station } from '../../../types';

export const KINTETSU_TENRI_STATIONS: Station[] = [
  {
    "id": "KHT-01",
    "stationNumber": "H32",
    "lineId": "kintetsu_tenri",
    "number": 1,
    "name": "平端",
    "nameKana": 'ひらはた',
    "nameEn": 'Hirahata',
    "lat": 34.606508,
    "lng": 135.783317,
    "transfers": [
      "近鉄橿原線"
    ],
    "address": '奈良県大和郡山市昭和町51',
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
    "id": "KHT-02",
    "stationNumber": "H33",
    "lineId": "kintetsu_tenri",
    "number": 2,
    "name": "二階堂",
    "nameKana": 'にかいどう',
    "nameEn": 'Nikaidō',
    "lat": 34.602073,
    "lng": 135.795858,
    "transfers": [],
    "address": '奈良県天理市二階堂上ノ庄町147-2',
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
    "id": "KHT-03",
    "stationNumber": "H34",
    "lineId": "kintetsu_tenri",
    "number": 3,
    "name": "前栽",
    "nameKana": 'せんざい',
    "nameEn": 'Senzai',
    "lat": 34.601143,
    "lng": 135.816467,
    "transfers": [],
    "address": '奈良県天理市杉本町290-6',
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
    "id": "KHT-04",
    "stationNumber": "H35",
    "lineId": "kintetsu_tenri",
    "number": 4,
    "name": "天理",
    "nameKana": 'てんり',
    "nameEn": 'Tenri',
    "lat": 34.60122,
    "lng": 135.829803,
    "transfers": [
      "JR万葉まほろば線"
    ],
    "address": '奈良県天理市川原城町',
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
