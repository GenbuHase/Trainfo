import type { Station } from '../../../types';

export const KEIHAN_OTO_STATIONS: Station[] = [
  {
    "id": "KHO-01",
    "stationNumber": "KH40",
    "lineId": "keihan_oto",
    "number": 1,
    "name": "三条",
    "nameKana": 'さんじょう',
    "nameEn": 'Sanjo',
    "lat": 35.009019,
    "lng": 135.772361,
    "transfers": [
      "京阪本線",
      "京都市営地下鉄東西線"
    ],
    "address": '京都府京都市東山区大橋町三条大橋東詰',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "KHO-02",
    "stationNumber": "KH41",
    "lineId": "keihan_oto",
    "number": 2,
    "name": "神宮丸太町",
    "nameKana": 'じんぐうまるたまち',
    "nameEn": 'Jingu-marutamachi',
    "lat": 35.018668,
    "lng": 135.772218,
    "transfers": [],
    "address": '京都府京都市左京区東丸太町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KHO-03",
    "stationNumber": "KH42",
    "lineId": "keihan_oto",
    "number": 3,
    "name": "出町柳",
    "nameKana": 'でまちやなぎ',
    "nameEn": 'Demachiyanagi',
    "lat": 35.030261,
    "lng": 135.772704,
    "transfers": [
      "叡山電鉄叡山本線"
    ],
    "address": '京都府京都市左京区田中上柳町32-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
