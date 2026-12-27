import type { Station } from '../../../types';

export const KINTETSU_DOMYOJI_STATIONS: Station[] = [
  {
    "id": "KND-01",
    "stationNumber": "N15",
    "lineId": "kintetsu_domyoji",
    "number": 1,
    "name": "道明寺",
    "nameKana": 'どうみょうじ',
    "nameEn": 'Dōmyōji',
    "lat": 34.568372,
    "lng": 135.620385,
    "transfers": [
      "近鉄南大阪線"
    ],
    "address": '大阪府藤井寺市道明寺3丁目1-55',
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
    "id": "KND-02",
    "stationNumber": "N16",
    "lineId": "kintetsu_domyoji",
    "number": 2,
    "name": "柏原南口",
    "nameKana": 'かしわらみなみぐち',
    "nameEn": 'Kashiwara-Minamiguchi',
    "lat": 34.581291,
    "lng": 135.624901,
    "transfers": [],
    "address": '大阪府柏原市上市2丁目3',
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
    "id": "KND-03",
    "stationNumber": "N17",
    "lineId": "kintetsu_domyoji",
    "number": 3,
    "name": "柏原",
    "nameKana": 'かいばら',
    "nameEn": 'Kaibara',
    "lat": 34.586286,
    "lng": 135.623493,
    "transfers": [
      "JR大和路線"
    ],
    "address": '大阪府柏原市上市一丁目',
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
