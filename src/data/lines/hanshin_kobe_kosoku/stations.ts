import type { Station } from '../../../types';

export const HANSHIN_KOBE_KOSOKU_STATIONS: Station[] = [
  {
    "id": "HSK-01",
    "stationNumber": "HS33",
    "lineId": "hanshin_kobe_kosoku",
    "number": 1,
    "name": "元町",
    "nameKana": 'もとまち',
    "nameEn": 'Motomachi',
    "lat": 34.689472,
    "lng": 135.187287,
    "transfers": [
      "阪神本線",
      "JR神戸線"
    ],
    "address": '兵庫県神戸市中央区元町高架通',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HSK-02",
    "stationNumber": "HS34",
    "lineId": "hanshin_kobe_kosoku",
    "number": 2,
    "name": "西元町",
    "nameKana": 'にしもとまち',
    "nameEn": 'Nishi Motomachi',
    "lat": 34.684022,
    "lng": 135.179844,
    "transfers": [],
    "address": '兵庫県神戸市中央区元町通6丁目8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HSK-03",
    "stationNumber": "HS35",
    "lineId": "hanshin_kobe_kosoku",
    "number": 3,
    "name": "高速神戸",
    "nameKana": 'こうそくこうべ',
    "nameEn": 'Kosoku Kobe',
    "lat": 34.680437,
    "lng": 135.17623,
    "transfers": [
      "阪急神戸高速線"
    ],
    "address": '兵庫県神戸市兵庫区新開地2丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HSK-04",
    "stationNumber": "HS36",
    "lineId": "hanshin_kobe_kosoku",
    "number": 4,
    "name": "新開地",
    "nameKana": 'しんかいち',
    "nameEn": 'Shinkaichi',
    "lat": 34.676474,
    "lng": 135.169952,
    "transfers": [
      "阪急神戸高速線",
      "神戸電鉄神戸高速線"
    ],
    "address": '兵庫県神戸市兵庫区新開地2丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp', 'direct_limited_exp'],
    "isMajor": true,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "HSK-05",
    "stationNumber": "HS37",
    "lineId": "hanshin_kobe_kosoku",
    "number": 5,
    "name": "大開",
    "nameKana": 'だいかい',
    "nameEn": 'Daikai',
    "lat": 34.67119,
    "lng": 135.161767,
    "transfers": [],
    "address": '兵庫県神戸市兵庫区水木通7丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HSK-06",
    "stationNumber": "HS38",
    "lineId": "hanshin_kobe_kosoku",
    "number": 6,
    "name": "高速長田",
    "nameKana": 'こうそくながた',
    "nameEn": 'Kōsoku Nagata',
    "lat": 34.666851,
    "lng": 135.150663,
    "transfers": [],
    "address": '兵庫県神戸市長田区北町2丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HSK-07",
    "stationNumber": "HS39",
    "lineId": "hanshin_kobe_kosoku",
    "number": 7,
    "name": "西代",
    "nameKana": 'にしだい',
    "nameEn": 'Nishidai',
    "lat": 34.663149,
    "lng": 135.145264,
    "transfers": [
      "山陽電鉄本線"
    ],
    "address": '兵庫県神戸市長田区御屋敷通2丁目6-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp', 'direct_limited_exp'],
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
