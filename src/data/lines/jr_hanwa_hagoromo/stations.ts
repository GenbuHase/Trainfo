import type { Station } from '../../../types';

export const JR_HANWA_HAGOROMO_STATIONS: Station[] = [
  {
    "id": "JR-R33",
    "lineId": "jr_hanwa_hagoromo",
    "number": 1,
    "name": "鳳",
    "nameKana": "おおとり",
    "nameEn": "Otori",
    "lat": 34.531892,
    "lng": 135.458814,
    "transfers": [
      "JR阪和線"
    ],
    "address": '大阪府堺市西区鳳東町一丁',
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
    },
    "stationNumber": "JR-R33"
  },
  {
    "id": "JR-R33H",
    "lineId": "jr_hanwa_hagoromo",
    "number": 2,
    "name": "東羽衣",
    "nameKana": "ひがしはごろも",
    "nameEn": "Higashi-Hagoromo",
    "lat": 34.535192,
    "lng": 135.4426,
    "transfers": [
      "南海本線"
    ],
    "address": '大阪府高石市東羽衣1丁目18-49',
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
