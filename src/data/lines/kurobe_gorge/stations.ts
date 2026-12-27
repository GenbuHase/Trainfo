import type { Station } from '../../../types';

export const KUROBE_GORGE_STATIONS: Station[] = [
  {
    "id": "KGR-01",
    "lineId": "kurobe_gorge",
    "number": 1,
    "name": "宇奈月",
    "nameKana": 'うなづき',
    "nameEn": 'Unazuki',
    "lat": 36.815416,
    "lng": 137.585187,
    "transfers": [
      "富山地方鉄道本線"
    ],
    "address": '富山県黒部市黒部峡谷口9',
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
    "id": "KGR-02",
    "lineId": "kurobe_gorge",
    "number": 2,
    "name": "黒薙",
    "nameKana": 'くろなぎ',
    "nameEn": 'Kuronagi',
    "lat": 36.786377,
    "lng": 137.625054,
    "transfers": [],
    "address": '富山県黒部市宇奈月町音澤',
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
    "id": "KGR-03",
    "lineId": "kurobe_gorge",
    "number": 3,
    "name": "鐘釣",
    "nameKana": 'かねつり',
    "nameEn": 'Kanetsuri',
    "lat": 36.734323,
    "lng": 137.651564,
    "transfers": [],
    "address": '富山県黒部市宇奈月温泉',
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
    "id": "KGR-04",
    "lineId": "kurobe_gorge",
    "number": 4,
    "name": "欅平",
    "nameKana": 'けやきだいら',
    "nameEn": 'Keyakidaira',
    "lat": 36.696748,
    "lng": 137.658224,
    "transfers": [],
    "address": '富山県黒部市宇奈月温泉',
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
