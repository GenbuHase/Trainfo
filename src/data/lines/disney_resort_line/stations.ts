import type { Station } from '../../../types';

export const DISNEY_RESORT_LINE_STATIONS: Station[] = [
  {
    "id": "DRL-01",
    "lineId": "disney_resort_line",
    "number": 1,
    "name": "リゾートゲートウェイ・ステーション",
    "nameKana": "りぞーとげーとうぇいすてーしょん",
    "nameEn": "Resort Gateway Station",
    "lat": 35.635241,
    "lng": 139.885102,
    "transfers": [
      "JR京葉線"
    ],
    "address": '千葉県浦安市舞浜1-4',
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
    "id": "DRL-02",
    "lineId": "disney_resort_line",
    "number": 2,
    "name": "東京ディズニーランド・ステーション",
    "nameKana": "とうきょうでぃずにーらんどすてーしょん",
    "nameEn": "Tokyo Disneyland Station",
    "lat": 35.63597,
    "lng": 139.878603,
    "transfers": [],
    "address": '千葉県浦安市舞浜1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
    "id": "DRL-03",
    "lineId": "disney_resort_line",
    "number": 3,
    "name": "ベイサイド・ステーション",
    "nameKana": "べいさいどすてーしょん",
    "nameEn": "Bayside Station",
    "lat": 35.627861,
    "lng": 139.876365,
    "transfers": [],
    "address": '千葉県浦安市舞浜1-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
    "id": "DRL-04",
    "lineId": "disney_resort_line",
    "number": 4,
    "name": "東京ディズニーシー・ステーション",
    "nameKana": "とうきょうでぃずにーしーすてーしょん",
    "nameEn": "Tokyo DisneySea Station",
    "lat": 35.627396,
    "lng": 139.889521,
    "transfers": [],
    "address": '千葉県浦安市舞浜2-36',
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
