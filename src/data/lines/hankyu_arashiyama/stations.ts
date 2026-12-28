import type { Station } from '../../../types';

export const HANKYU_ARASHIYAMA_STATIONS: Station[] = [
  {
    "id": "HKAR-01",
    "stationNumber": "HK-81",
    "lineId": "hankyu_arashiyama",
    "number": 1,
    "name": "桂",
    "nameKana": 'かつら',
    "nameEn": 'Katsura',
    "lat": 34.979432,
    "lng": 135.703242,
    "transfers": [
      "阪急京都本線"
    ],
    "address": '京都府京都市西京区川島北裏町97-2',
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
    "id": "HKAR-02",
    "stationNumber": "HK-96",
    "lineId": "hankyu_arashiyama",
    "number": 2,
    "name": "上桂",
    "nameKana": 'かみかつら',
    "nameEn": 'Kamikatsura',
    "lat": 34.990308,
    "lng": 135.695949,
    "transfers": [],
    "address": '京都府京都市西京区上桂宮ノ後町33-2',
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
    "id": "HKAR-03",
    "stationNumber": "HK-97",
    "lineId": "hankyu_arashiyama",
    "number": 3,
    "name": "松尾大社",
    "nameKana": 'まつおたいしゃ',
    "nameEn": 'Matsuo-taisha',
    "lat": 35.000312,
    "lng": 135.688223,
    "transfers": [],
    "address": '京都府京都市西京区嵐山宮ノ前町49',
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
    "id": "HKAR-04",
    "stationNumber": "HK-98",
    "lineId": "hankyu_arashiyama",
    "number": 4,
    "name": "嵐山",
    "nameKana": 'あらしやま',
    "nameEn": 'Arashiyama',
    "lat": 35.010007,
    "lng": 135.681885,
    "transfers": [],
    "address": '京都府京都市右京区嵯峨天龍寺造路町20',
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
