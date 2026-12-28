import type { Station } from '../../../types';

export const KUROBE_CABLE_STATIONS: Station[] = [
  {
    "id": "KBC-01",
    "lineId": "kurobe_cable",
    "number": 1,
    "name": "黒部湖",
    "nameKana": 'くろべこ',
    "nameEn": 'Kurobeko',
    "lat": 36.566528,
    "lng": 137.658254,
    "transfers": [],
    "address": '富山県中新川郡立山町芦峅寺黒部湖',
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
    "id": "KBC-02",
    "lineId": "kurobe_cable",
    "number": 2,
    "name": "黒部平",
    "nameKana": 'くろべだいら',
    "nameEn": 'Kurobedaira',
    "lat": 36.567145,
    "lng": 137.650148,
    "transfers": [],
    "address": '富山県中新川郡立山町芦峅寺',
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
