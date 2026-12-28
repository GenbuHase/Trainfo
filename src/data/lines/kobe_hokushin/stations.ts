import type { Station } from '../../../types';

export const KOBE_HOKUSHIN_STATIONS: Station[] = [
  {
    "id": "KBH-01",
    "stationNumber": "S01",
    "lineId": "kobe_hokushin",
    "number": 1,
    "name": "谷上",
    "nameKana": 'たにがみ',
    "nameEn": 'Tanigami',
    "lat": 34.761614,
    "lng": 135.171459,
    "transfers": [
      "神戸電鉄有馬線"
    ],
    "address": '兵庫県神戸市北区谷上東町1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
    "id": "KBH-02",
    "stationNumber": "S02",
    "lineId": "kobe_hokushin",
    "number": 2,
    "name": "新神戸",
    "nameKana": 'しんこうべ',
    "nameEn": 'Shin-Kobe',
    "lat": 34.70471,
    "lng": 135.195645,
    "transfers": [
      "神戸市営地下鉄西神・山手線",
      "JR山陽新幹線"
    ],
    "address": '兵庫県神戸市中央区葺合町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
