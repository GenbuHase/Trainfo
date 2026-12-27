import type { Station } from '../../../types';

export const JR_GALA_YUZAWA_STATIONS: Station[] = [
  {
    "id": "GY-01",
    "lineId": "jr_gala_yuzawa",
    "number": 1,
    "name": "越後湯沢",
    "nameKana": "えちごゆざわ",
    "nameEn": "Echigo-Yuzawa",
    "lat": 36.935859,
    "lng": 138.809298,
    "transfers": [
      "JR上越新幹線",
      "JR上越線",
      "北越急行ほくほく線"
    ],
    "address": '新潟県南魚沼郡湯沢町大字湯沢主水2427-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "tanigawa"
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
    "id": "GY-02",
    "lineId": "jr_gala_yuzawa",
    "number": 2,
    "name": "ガーラ湯沢",
    "nameKana": "がーらゆざわ",
    "nameEn": "GALA Yuzawa",
    "lat": 36.951234,
    "lng": 138.799319,
    "transfers": [],
    "address": '新潟県南魚沼郡湯沢町大字湯沢字茅平',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "tanigawa"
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
