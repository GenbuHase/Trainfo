import type { Station } from '../../../types';

export const NANKAI_TAKASHINOHAMA_STATIONS: Station[] = [
  {
    "id": "NKTK-01",
    "stationNumber": "NK16",
    "lineId": "nankai_takashinohama",
    "number": 1,
    "name": "羽衣",
    "nameKana": 'はごろも',
    "nameEn": 'Hagoromo',
    "lat": 34.533939,
    "lng": 135.441552,
    "transfers": [
      "南海本線",
      "JR羽衣線"
    ],
    "address": '大阪府高石市羽衣1丁目15-16',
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
    "id": "NKTK-02",
    "stationNumber": "NK16-1",
    "lineId": "nankai_takashinohama",
    "number": 2,
    "name": "伽羅橋",
    "nameKana": 'きゃらばし',
    "nameEn": 'Kyarabashi',
    "lat": 34.528791,
    "lng": 135.436647,
    "transfers": [],
    "address": '大阪府高石市羽衣5丁目15-18',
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
    "id": "NKTK-03",
    "stationNumber": "NK16-2",
    "lineId": "nankai_takashinohama",
    "number": 3,
    "name": "高師浜",
    "nameKana": 'たかしのはま',
    "nameEn": 'Takashinohama',
    "lat": 34.527285,
    "lng": 135.431731,
    "transfers": [],
    "address": '大阪府高石市高師浜4丁目1-37',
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
