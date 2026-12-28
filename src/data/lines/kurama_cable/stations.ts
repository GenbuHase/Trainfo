import type { Station } from '../../../types';

export const KURAMA_CABLE_STATIONS: Station[] = [
  {
    "id": "KRC-01",
    "lineId": "kurama_cable",
    "number": 1,
    "name": "山門",
    "nameKana": 'さんもん',
    "nameEn": 'Sanmon Station',
    "lat": 35.114787,
    "lng": 135.772773,
    "transfers": [
      "叡山電鉄鞍馬線"
    ],
    "address": '京都府京都市左京区鞍馬本町',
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
    "id": "KRC-02",
    "lineId": "kurama_cable",
    "number": 2,
    "name": "多宝塔",
    "nameKana": 'たほうとう',
    "nameEn": 'Tahōtō',
    "lat": 35.116319,
    "lng": 135.772762,
    "transfers": [],
    "address": '京都府京都市左京区鞍馬本町',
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
