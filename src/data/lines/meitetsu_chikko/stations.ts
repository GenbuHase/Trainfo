import type { Station } from '../../../types';

export const MEITETSU_CHIKKO_STATIONS: Station[] = [
  {
    "id": "CH-01",
    "stationNumber": "TA03",
    "lineId": "meitetsu_chikko",
    "number": 1,
    "name": "大江",
    "nameKana": 'おおえ',
    "nameEn": 'Ōe',
    "lat": 35.093505,
    "lng": 136.912789,
    "transfers": [
      "名鉄常滑線"
    ],
    "address": '愛知県名古屋市南区加福本通2丁目8-1',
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
    "id": "CH-02",
    "stationNumber": "CH01",
    "lineId": "meitetsu_chikko",
    "number": 2,
    "name": "東名古屋港",
    "nameKana": 'ひがしなごやこう',
    "nameEn": 'Higashi Nagoyakō',
    "lat": 35.089066,
    "lng": 136.898675,
    "transfers": [],
    "address": '愛知県名古屋市港区大江町9',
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
