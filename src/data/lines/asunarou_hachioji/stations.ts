import type { Station } from '../../../types';

export const ASUNAROU_HACHIOJI_STATIONS: Station[] = [
  {
    "id": "YAH-01",
    "lineId": "asunarou_hachioji",
    "number": 1,
    "name": "日永",
    "nameKana": 'ひなが',
    "nameEn": 'Hinaga',
    "lat": 34.955848,
    "lng": 136.604304,
    "transfers": [
      "四日市あすなろう鉄道内部線"
    ],
    "address": '三重県四日市市日永1丁目14-6',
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
    "id": "YAH-02",
    "lineId": "asunarou_hachioji",
    "number": 2,
    "name": "西日野",
    "nameKana": 'にしひの',
    "nameEn": 'Nishihino',
    "lat": 34.952941,
    "lng": 136.591144,
    "transfers": [],
    "address": '三重県四日市市西日野町',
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
