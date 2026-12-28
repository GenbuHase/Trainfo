import type { Station } from '../../../types';

export const HANKYU_MINOO_STATIONS: Station[] = [
  {
    "id": "HKMN-01",
    "stationNumber": "HK-48",
    "lineId": "hankyu_minoo",
    "number": 1,
    "name": "石橋阪大前",
    "nameKana": 'いしばしはんだいまえ',
    "nameEn": 'Ishibashi Handai-mae',
    "lat": 34.808065,
    "lng": 135.445787,
    "transfers": [
      "阪急宝塚本線"
    ],
    "address": '大阪府池田市石橋2丁目18-1',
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
    "id": "HKMN-02",
    "stationNumber": "HK-57",
    "lineId": "hankyu_minoo",
    "number": 2,
    "name": "桜井",
    "nameKana": 'さくらい',
    "nameEn": 'Sakurai',
    "lat": 34.816629,
    "lng": 135.4605,
    "transfers": [],
    "address": '大阪府箕面市桜井2丁目2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "HKMN-03",
    "stationNumber": "HK-58",
    "lineId": "hankyu_minoo",
    "number": 3,
    "name": "牧落",
    "nameKana": 'まきおち',
    "nameEn": 'Makiochi',
    "lat": 34.823382,
    "lng": 135.465858,
    "transfers": [],
    "address": '大阪府箕面市桜4丁目1-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "HKMN-04",
    "stationNumber": "HK-59",
    "lineId": "hankyu_minoo",
    "number": 4,
    "name": "箕面",
    "nameKana": 'みのお',
    "nameEn": 'Minoh',
    "lat": 34.834792,
    "lng": 135.468198,
    "transfers": [],
    "address": '大阪府箕面市箕面1丁目1-1',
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
