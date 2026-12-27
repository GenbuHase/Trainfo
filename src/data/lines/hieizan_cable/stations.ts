import type { Station } from '../../../types';

export const HIEIZAN_CABLE_STATIONS: Station[] = [
  {
    "id": "HIC-01",
    "lineId": "hieizan_cable",
    "number": 1,
    "name": "ケーブル坂本",
    "nameKana": 'けーぶるさかもと',
    "nameEn": 'Cable Sakamoto',
    "lat": 35.069632,
    "lng": 135.863838,
    "transfers": [
      "京阪石山坂本線"
    ],
    "address": "滋賀県大津市坂本本町",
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
    "id": "HIC-02",
    "lineId": "hieizan_cable",
    "number": 2,
    "name": "ほうらい丘",
    "nameKana": "ほうらいおか",
    "nameEn": "Horaioka",
    "lat": 35.068175,
    "lng": 135.860917,
    "transfers": [],
    "address": "滋賀県大津市坂本本町",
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
    "id": "HIC-03",
    "lineId": "hieizan_cable",
    "number": 3,
    "name": "もたて山",
    "nameKana": "もたてやま",
    "nameEn": "Motateyama",
    "lat": 35.067616,
    "lng": 135.84886,
    "transfers": [],
    "address": "滋賀県大津市坂本本町",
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
    "id": "HIC-04",
    "lineId": "hieizan_cable",
    "number": 4,
    "name": "ケーブル延暦寺",
    "nameKana": 'けーぶるえんりゃくじ',
    "nameEn": 'Cable Enryakuji',
    "lat": 35.066546,
    "lng": 135.843936,
    "transfers": [],
    "address": "滋賀県大津市坂本本町",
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
