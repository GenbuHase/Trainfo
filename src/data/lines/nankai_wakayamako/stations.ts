import type { Station } from '../../../types';

export const NANKAI_WAKAYAMAKO_STATIONS: Station[] = [
  {
    "id": "NKWP-01",
    "stationNumber": "NK45",
    "lineId": "nankai_wakayamako",
    "number": 1,
    "name": "和歌山市",
    "nameKana": 'わかやまし',
    "nameEn": 'Wakayamashi',
    "lat": 34.236731,
    "lng": 135.166576,
    "transfers": [
      "南海本線",
      "JRきのくに線"
    ],
    "address": '和歌山県和歌山市東蔵前丁3-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "NKWP-02",
    "stationNumber": "NK45-1",
    "lineId": "nankai_wakayamako",
    "number": 2,
    "name": "和歌山港",
    "nameKana": 'わかやまこう',
    "nameEn": 'Wakayamakō',
    "lat": 34.217065,
    "lng": 135.146304,
    "transfers": [],
    "address": '和歌山県和歌山市湊',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
