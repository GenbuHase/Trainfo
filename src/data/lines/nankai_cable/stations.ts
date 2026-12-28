import type { Station } from '../../../types';

export const NANKAI_CABLE_STATIONS: Station[] = [
  {
    "id": "NKC-01",
    "stationNumber": "NK86",
    "lineId": "nankai_cable",
    "number": 1,
    "name": "極楽橋",
    "nameKana": 'ごくらくばし',
    "nameEn": 'Gokurakubashi',
    "lat": 34.233701,
    "lng": 135.581895,
    "transfers": [
      "南海高野線"
    ],
    "address": '和歌山県伊都郡高野町高野山国有林',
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
    "id": "NKC-02",
    "stationNumber": "NK87",
    "lineId": "nankai_cable",
    "number": 2,
    "name": "高野山",
    "nameKana": "こうやさん",
    "nameEn": 'Koyasan',
    "lat": 34.227723,
    "lng": 135.577428,
    "transfers": [],
    "address": "和歌山県伊都郡高野町高野山",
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
