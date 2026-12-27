import type { Station } from '../../../types';

export const SHINTETSU_KOBE_KOSOKU_STATIONS: Station[] = [
  {
    "id": "KBK2-01",
    "stationNumber": "KB01",
    "lineId": "shintetsu_kobe_kosoku",
    "number": 1,
    "name": "新開地",
    "nameKana": 'しんかいち',
    "nameEn": 'Shinkaichi',
    "lat": 34.67641,
    "lng": 135.169323,
    "transfers": [
      "阪急神戸高速線",
      "阪神神戸高速線"
    ],
    "address": '兵庫県神戸市兵庫区新開地2丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'special_rapid', 'express'],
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
    "id": "KBK2-02",
    "stationNumber": "KB02",
    "lineId": "shintetsu_kobe_kosoku",
    "number": 2,
    "name": "湊川",
    "nameKana": 'みなとがわ',
    "nameEn": 'Minatogawa',
    "lat": 34.679325,
    "lng": 135.166145,
    "transfers": [
      "神戸電鉄有馬線",
      "神戸市営地下鉄西神・山手線"
    ],
    "address": '兵庫県神戸市兵庫区荒田町1丁目20-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'special_rapid', 'express'],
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
