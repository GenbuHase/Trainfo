import type { Station } from '../../../types';

export const MEITETSU_TOYOKAWA_STATIONS: Station[] = [
  {
    "id": "TK-01",
    "stationNumber": "NH04",
    "lineId": "meitetsu_toyokawa",
    "number": 1,
    "name": "国府",
    "nameKana": 'こう',
    "nameEn": 'Kō',
    "lat": 34.83761,
    "lng": 137.328054,
    "transfers": [
      "名鉄名古屋本線"
    ],
    "address": '愛知県豊川市久保町葉善寺35',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TK-02",
    "stationNumber": "TK01",
    "lineId": "meitetsu_toyokawa",
    "number": 2,
    "name": "八幡",
    "nameKana": 'やわた',
    "nameEn": 'Yawata',
    "lat": 34.829081,
    "lng": 137.352185,
    "transfers": [],
    "address": '愛知県豊川市八幡町鐘鋳場116',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TK-03",
    "stationNumber": "TK02",
    "lineId": "meitetsu_toyokawa",
    "number": 3,
    "name": "諏訪町",
    "nameKana": 'すわちょう',
    "nameEn": 'Suwachō',
    "lat": 34.823736,
    "lng": 137.369827,
    "transfers": [],
    "address": '愛知県豊川市諏訪3丁目250',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TK-04",
    "stationNumber": "TK03",
    "lineId": "meitetsu_toyokawa",
    "number": 4,
    "name": "稲荷口",
    "nameKana": 'いなりぐち',
    "nameEn": 'Inariguchi',
    "lat": 34.818581,
    "lng": 137.386936,
    "transfers": [],
    "address": '愛知県豊川市駅前通三丁目33番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TK-05",
    "stationNumber": "TK04",
    "lineId": "meitetsu_toyokawa",
    "number": 5,
    "name": "豊川稲荷",
    "nameKana": 'とよかわいなり',
    "nameEn": 'Toyokawa-Inari',
    "lat": 34.822292,
    "lng": 137.396333,
    "transfers": [
      "JR飯田線"
    ],
    "address": '愛知県豊川市豊川町仁保通18',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
