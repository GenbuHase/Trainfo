import type { Station } from '../../../types';

export const OHMI_YOKAICHI_STATIONS: Station[] = [
  {
    "id": "OHY-01",
    "lineId": "ohmi_yokaichi",
    "number": 1,
    "name": "八日市",
    "nameKana": 'ようかいち',
    "nameEn": 'Yōkaichi',
    "lat": 35.11444,
    "lng": 136.19462,
    "transfers": [
      "近江鉄道本線"
    ],
    "address": '滋賀県東近江市八日市浜野町1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "OHY-02",
    "lineId": "ohmi_yokaichi",
    "number": 2,
    "name": "新八日市",
    "nameKana": 'しんようかいち',
    "nameEn": 'Shin-Yokaichi',
    "lat": 35.110254,
    "lng": 136.191072,
    "transfers": [],
    "address": '滋賀県東近江市八日市清水2丁目10-1',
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
    "id": "OHY-03",
    "lineId": "ohmi_yokaichi",
    "number": 3,
    "name": "太郎坊宮前",
    "nameKana": 'たろぼうぐうまえ',
    "nameEn": 'Tarobougumae',
    "lat": 35.108494,
    "lng": 136.183768,
    "transfers": [],
    "address": '滋賀県東近江市小脇町753-5',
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
    "id": "OHY-04",
    "lineId": "ohmi_yokaichi",
    "number": 4,
    "name": "市辺",
    "nameKana": 'いちのべ',
    "nameEn": 'Ichinobe',
    "lat": 35.103888,
    "lng": 136.165794,
    "transfers": [],
    "address": '滋賀県東近江市市辺町2801',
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
    "id": "OHY-05",
    "lineId": "ohmi_yokaichi",
    "number": 5,
    "name": "平田",
    "nameKana": 'ひらた',
    "nameEn": 'Hirata',
    "lat": 35.110205,
    "lng": 136.14653,
    "transfers": [],
    "address": '滋賀県東近江市平田町',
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
    "id": "OHY-06",
    "lineId": "ohmi_yokaichi",
    "number": 6,
    "name": "武佐",
    "nameKana": 'むさ',
    "nameEn": 'Musa',
    "lat": 35.114934,
    "lng": 136.130446,
    "transfers": [],
    "address": '滋賀県近江八幡市長光寺町55-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "OHY-07",
    "lineId": "ohmi_yokaichi",
    "number": 7,
    "name": "近江八幡",
    "nameKana": 'おうみはちまん',
    "nameEn": 'Omi-Hachiman',
    "lat": 35.122303,
    "lng": 136.10276,
    "transfers": [
      "JR琵琶湖線"
    ],
    "address": '滋賀県近江八幡市鷹飼町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
