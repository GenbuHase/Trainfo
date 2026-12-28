import type { Station } from '../../../types';

export const KEIHAN_NAKANOSHIMA_STATIONS: Station[] = [
  {
    "id": "KHN-01",
    "stationNumber": "KH54",
    "lineId": "keihan_nakanoshima",
    "number": 1,
    "name": "中之島",
    "nameKana": 'なかのしま',
    "nameEn": 'Nakanoshima',
    "lat": 34.690913,
    "lng": 135.486754,
    "transfers": [],
    "address": '大阪府大阪市北区中之島5丁目3-50',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_rapid_exp'],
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
    "id": "KHN-02",
    "stationNumber": "KH53",
    "lineId": "keihan_nakanoshima",
    "number": 2,
    "name": "渡辺橋",
    "nameKana": 'わたなべばし',
    "nameEn": 'Watanabebashi',
    "lat": 34.693775,
    "lng": 135.494441,
    "transfers": [],
    "address": '大阪府大阪市北区中之島3丁目2-30',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_rapid_exp'],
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
    "id": "KHN-03",
    "stationNumber": "KH52",
    "lineId": "keihan_nakanoshima",
    "number": 3,
    "name": "大江橋",
    "nameKana": 'おおえばし',
    "nameEn": 'Oebashi',
    "lat": 34.694296,
    "lng": 135.499757,
    "transfers": [],
    "address": '大阪府大阪市北区中之島2丁目1-40',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_rapid_exp'],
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
    "id": "KHN-04",
    "stationNumber": "KH51",
    "lineId": "keihan_nakanoshima",
    "number": 4,
    "name": "なにわ橋",
    "nameKana": 'なにわばし',
    "nameEn": 'Naniwabashi',
    "lat": 34.692958,
    "lng": 135.506038,
    "transfers": [],
    "address": '大阪府大阪市北区中之島1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_rapid_exp'],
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
    "id": "KHN-05",
    "stationNumber": "KH03",
    "lineId": "keihan_nakanoshima",
    "number": 5,
    "name": "天満橋",
    "nameKana": 'てんまばし',
    "nameEn": 'Temmabashi',
    "lat": 34.690288,
    "lng": 135.516419,
    "transfers": [
      "京阪本線",
      "Osaka Metro谷町線"
    ],
    "address": '大阪府大阪市中央区天満橋京町1番1号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_rapid_exp'],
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
