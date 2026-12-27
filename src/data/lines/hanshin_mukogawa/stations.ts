import type { Station } from '../../../types';

export const HANSHIN_MUKOGAWA_STATIONS: Station[] = [
  {
    "id": "HSM-01",
    "stationNumber": "HS12",
    "lineId": "hanshin_mukogawa",
    "number": 1,
    "name": "武庫川",
    "nameKana": 'むこがわ',
    "nameEn": 'Mukogawa',
    "lat": 34.718485,
    "lng": 135.38139,
    "transfers": [
      "阪神本線"
    ],
    "address": '兵庫県尼崎市大庄西町1丁目1-1',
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
    "id": "HSM-02",
    "stationNumber": "HS53",
    "lineId": "hanshin_mukogawa",
    "number": 2,
    "name": "東鳴尾",
    "nameKana": 'ひがしなるお',
    "nameEn": 'Higashi-Naruo',
    "lat": 34.712635,
    "lng": 135.379085,
    "transfers": [],
    "address": '兵庫県西宮市東鳴尾町1丁目7',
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
    "id": "HSM-03",
    "stationNumber": "HS52",
    "lineId": "hanshin_mukogawa",
    "number": 3,
    "name": "洲先",
    "nameKana": 'すざき',
    "nameEn": 'Suzaki',
    "lat": 34.709069,
    "lng": 135.378069,
    "transfers": [],
    "address": '兵庫県西宮市東鳴尾町2丁目17',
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
    "id": "HSM-04",
    "stationNumber": "HS51",
    "lineId": "hanshin_mukogawa",
    "number": 4,
    "name": "武庫川団地前",
    "nameKana": 'むこがわだんちまえ',
    "nameEn": 'Mukogawadanchi-Mae',
    "lat": 34.704991,
    "lng": 135.374707,
    "transfers": [],
    "address": '兵庫県西宮市上田東町4-82',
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
