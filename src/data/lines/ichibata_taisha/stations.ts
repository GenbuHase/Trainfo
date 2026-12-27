import type { Station } from '../../../types';

export const ICHIBATA_TAISHA_STATIONS: Station[] = [
  {
    "id": "IBT-01",
    "lineId": "ichibata_taisha",
    "number": 1,
    "name": "川跡",
    "nameKana": 'かわと',
    "nameEn": 'Kawato',
    "lat": 35.395084,
    "lng": 132.776252,
    "transfers": [
      "一畑電車北松江線"
    ],
    "address": '島根県出雲市武志町1077-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBT-02",
    "lineId": "ichibata_taisha",
    "number": 2,
    "name": "高浜",
    "nameKana": 'たかはま',
    "nameEn": 'Takahama',
    "lat": 35.390785,
    "lng": 132.746649,
    "transfers": [],
    "address": '島根県出雲市里方町793-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
    "id": "IBT-03",
    "lineId": "ichibata_taisha",
    "number": 3,
    "name": "遙堪",
    "nameKana": 'ようかん',
    "nameEn": 'Yokan',
    "lat": 35.389267,
    "lng": 132.725853,
    "transfers": [],
    "address": '島根県出雲市常松町179-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
    "id": "IBT-04",
    "lineId": "ichibata_taisha",
    "number": 4,
    "name": "浜山公園北口",
    "nameKana": 'はまやまこうえんきたぐち',
    "nameEn": 'Hamayamakoen-Kitaguchi',
    "lat": 35.38915,
    "lng": 132.708071,
    "transfers": [],
    "address": '島根県出雲市大社町入南983-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBT-05",
    "lineId": "ichibata_taisha",
    "number": 5,
    "name": "出雲大社前",
    "nameKana": 'いずもたいしゃまえ',
    "nameEn": 'Izumo Taisha-mae',
    "lat": 35.393516,
    "lng": 132.687244,
    "transfers": [],
    "address": '島根県出雲市大社町杵築南1346-9',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
