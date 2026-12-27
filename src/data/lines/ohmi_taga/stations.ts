import type { Station } from '../../../types';

export const OHMI_TAGA_STATIONS: Station[] = [
  {
    "id": "OHT-01",
    "lineId": "ohmi_taga",
    "number": 1,
    "name": "高宮",
    "nameKana": 'たかみや',
    "nameEn": 'Takamiya',
    "lat": 35.236365,
    "lng": 136.260638,
    "transfers": [
      "近江鉄道本線"
    ],
    "address": '滋賀県彦根市高宮町876-1',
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
    "id": "OHT-02",
    "lineId": "ohmi_taga",
    "number": 2,
    "name": "スクリーン",
    "nameKana": 'すくりーん',
    "nameEn": 'Screen',
    "lat": 35.233208,
    "lng": 136.26729,
    "transfers": [],
    "address": '滋賀県彦根市高宮町458-1',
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
    "id": "OHT-03",
    "lineId": "ohmi_taga",
    "number": 3,
    "name": "多賀大社前",
    "nameKana": 'たがたいしゃまえ',
    "nameEn": 'Taga Taisha-mae',
    "lat": 35.226445,
    "lng": 136.284316,
    "transfers": [],
    "address": '滋賀県犬上郡多賀町大字多賀1322',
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
