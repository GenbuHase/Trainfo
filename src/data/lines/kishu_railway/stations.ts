import type { Station } from '../../../types';

export const KISHU_RAILWAY_STATIONS: Station[] = [
  {
    "id": "KSH-01",
    "lineId": "kishu_railway",
    "number": 1,
    "name": "御坊",
    "nameKana": 'ごぼう',
    "nameEn": 'Gobo',
    "lat": 33.907647,
    "lng": 135.158653,
    "transfers": [
      "JRきのくに線"
    ],
    "address": '和歌山県御坊市湯川町小松原',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
    "id": "KSH-02",
    "lineId": "kishu_railway",
    "number": 2,
    "name": "学門",
    "nameKana": 'がくもん',
    "nameEn": 'Gakumon',
    "lat": 33.896588,
    "lng": 135.156908,
    "transfers": [],
    "address": '和歌山県御坊市湯川町財部750-2',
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
    "id": "KSH-03",
    "lineId": "kishu_railway",
    "number": 3,
    "name": "紀伊御坊",
    "nameKana": 'きいごぼう',
    "nameEn": 'Kii-Gobo',
    "lat": 33.894395,
    "lng": 135.154772,
    "transfers": [],
    "address": '和歌山県御坊市薗275',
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
    "id": "KSH-04",
    "lineId": "kishu_railway",
    "number": 4,
    "name": "市役所前",
    "nameKana": 'しやくしょまえ',
    "nameEn": 'Shiyakusho-mae',
    "lat": 33.890002,
    "lng": 135.153002,
    "transfers": [],
    "address": '和歌山県御坊市薗351-2',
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
    "id": "KSH-05",
    "lineId": "kishu_railway",
    "number": 5,
    "name": "西御坊",
    "nameKana": 'にしごぼう',
    "nameEn": 'Nishi-Gobō',
    "lat": 33.886808,
    "lng": 135.152967,
    "transfers": [],
    "address": '和歌山県御坊市薗563-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
