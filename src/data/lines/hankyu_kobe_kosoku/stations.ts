import type { Station } from '../../../types';

export const HANKYU_KOBE_KOSOKU_STATIONS: Station[] = [
  {
    "id": "HKKK-01",
    "stationNumber": "HK-16",
    "lineId": "hankyu_kobe_kosoku",
    "number": 1,
    "name": "神戸三宮",
    "nameKana": 'こうべさんのみや',
    "nameEn": 'Kobe-Sannomiya',
    "lat": 34.693111,
    "lng": 135.192941,
    "transfers": [
      "阪急神戸本線",
      "JR神戸線",
      "阪神本線",
      "神戸市営地下鉄西神・山手線"
    ],
    "address": '兵庫県神戸市中央区加納町4丁目2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKKK-02",
    "stationNumber": "HK-17",
    "lineId": "hankyu_kobe_kosoku",
    "number": 2,
    "name": "花隈",
    "nameKana": 'はなくま',
    "nameEn": 'Hanakuma',
    "lat": 34.686117,
    "lng": 135.181118,
    "transfers": [],
    "address": '兵庫県神戸市中央区北長狭通6丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKKK-03",
    "stationNumber": "HS35",
    "lineId": "hankyu_kobe_kosoku",
    "number": 3,
    "name": "高速神戸",
    "nameKana": 'こうそくこうべ',
    "nameEn": 'Kosoku Kobe',
    "lat": 34.679531,
    "lng": 135.174913,
    "transfers": [
      "阪神神戸高速線"
    ],
    "address": '兵庫県神戸市兵庫区新開地2丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKKK-04",
    "stationNumber": "HS36",
    "lineId": "hankyu_kobe_kosoku",
    "number": 4,
    "name": "新開地",
    "nameKana": 'しんかいち',
    "nameEn": 'Shinkaichi',
    "lat": 34.678822,
    "lng": 135.173703,
    "transfers": [
      "阪神神戸高速線",
      "神戸電鉄神戸高速線"
    ],
    "address": '兵庫県神戸市兵庫区新開地2丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_limited_exp', 'limited_exp'],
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
