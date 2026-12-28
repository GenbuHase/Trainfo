import type { Station } from '../../../types';

export const JR_SANIN_SENZAKI_STATIONS: Station[] = [
  {
    "id": "JRSNZ-01",
    "lineId": "jr_sanin_senzaki",
    "number": 1,
    "name": "長門市",
    "nameKana": 'ながとし',
    "nameEn": 'Nagatoshi',
    "lat": 34.37533,
    "lng": 131.18526,
    "transfers": [
      "JR山陰本線（益田～下関）",
      "JR美祢線"
    ],
    "address": '山口県長門市東深川903-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "JRSNZ-02",
    "lineId": "jr_sanin_senzaki",
    "number": 2,
    "name": "仙崎",
    "nameKana": 'せんざき',
    "nameEn": 'Senzaki',
    "lat": 34.387888,
    "lng": 131.198952,
    "transfers": [],
    "address": '山口県長門市仙崎1115',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
