import type { Station } from '../../../types';

export const NANKAI_AIRPORT_STATIONS: Station[] = [
  {
    "id": "NKA-01",
    "stationNumber": "NK30",
    "lineId": "nankai_airport",
    "number": 1,
    "name": "泉佐野",
    "nameKana": 'いずみさの',
    "nameEn": 'Izumisano',
    "lat": 34.411349,
    "lng": 135.31688,
    "transfers": [
      "南海本線"
    ],
    "address": '大阪府泉佐野市上町3丁目11-41',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'airport_exp', 'limited_exp'],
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
    "id": "NKA-02",
    "stationNumber": "NK31",
    "lineId": "nankai_airport",
    "number": 2,
    "name": "りんくうタウン",
    "nameKana": 'りんくうたうん',
    "nameEn": 'Rinku-Town',
    "lat": 34.410767,
    "lng": 135.299665,
    "transfers": [
      "JR関西空港線"
    ],
    "address": '大阪府泉佐野市りんくう往来北',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'airport_exp', 'limited_exp'],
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
    "id": "NKA-03",
    "stationNumber": "NK32",
    "lineId": "nankai_airport",
    "number": 3,
    "name": "関西空港",
    "nameKana": 'かんさいくうこう',
    "nameEn": 'Kansai-Airport',
    "lat": 34.435894,
    "lng": 135.243584,
    "transfers": [
      "JR関西空港線"
    ],
    "address": '大阪府田尻町泉州空港中',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'airport_exp', 'limited_exp'],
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
