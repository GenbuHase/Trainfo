import type { Station } from '../../../types';

export const MEITETSU_AIRPORT_STATIONS: Station[] = [
  {
    "id": "TAA-01",
    "stationNumber": "TA22",
    "lineId": "meitetsu_airport",
    "number": 1,
    "name": "常滑",
    "nameKana": 'とこなめ',
    "nameEn": 'Tokoname',
    "lat": 34.8906,
    "lng": 136.835436,
    "transfers": [
      "名鉄常滑線"
    ],
    "address": '愛知県常滑市鯉江本町5丁目141-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "TAA-02",
    "stationNumber": "TA23",
    "lineId": "meitetsu_airport",
    "number": 2,
    "name": "りんくう常滑",
    "nameKana": 'りんくうとこなめ',
    "nameEn": 'Rinkū Tokoname',
    "lat": 34.879669,
    "lng": 136.828202,
    "transfers": [],
    "address": '愛知県常滑市りんくう町二丁目3番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "TAA-03",
    "stationNumber": "TA24",
    "lineId": "meitetsu_airport",
    "number": 3,
    "name": "中部国際空港",
    "nameKana": 'ちゅうぶこくさいくうこう',
    "nameEn": 'Central Japan International Airport',
    "lat": 34.859937,
    "lng": 136.816167,
    "transfers": [],
    "address": '愛知県常滑市セントレア一丁目1番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
