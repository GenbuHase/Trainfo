import type { Station } from '../../../types';

export const SHIGARAKI_STATIONS: Station[] = [
  {
    "id": "SKR-01",
    "lineId": "shigaraki",
    "number": 1,
    "name": "貴生川",
    "nameKana": 'きぶかわ',
    "nameEn": 'Kibukawa',
    "lat": 34.952196,
    "lng": 136.153783,
    "transfers": [
      "JR草津線",
      "近江鉄道本線"
    ],
    "address": '滋賀県甲賀市水口町貴生川',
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
    "id": "SKR-02",
    "lineId": "shigaraki",
    "number": 2,
    "name": "紫香楽宮跡",
    "nameKana": 'しがらきぐうし',
    "nameEn": 'Shigarakigushi',
    "lat": 34.916341,
    "lng": 136.087957,
    "transfers": [],
    "address": '滋賀県甲賀市信楽町牧1-59',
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
    "id": "SKR-03",
    "lineId": "shigaraki",
    "number": 3,
    "name": "雲井",
    "nameKana": 'くもい',
    "nameEn": 'Kumoi',
    "lat": 34.911226,
    "lng": 136.084361,
    "transfers": [],
    "address": '滋賀県甲賀市信楽町牧915',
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
    "id": "SKR-04",
    "lineId": "shigaraki",
    "number": 4,
    "name": "勅旨",
    "nameKana": 'ちょくし',
    "nameEn": 'Chokushi',
    "lat": 34.893796,
    "lng": 136.073256,
    "transfers": [],
    "address": '滋賀県甲賀市信楽町勅旨388-3',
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
    "id": "SKR-05",
    "lineId": "shigaraki",
    "number": 5,
    "name": "玉桂寺前",
    "nameKana": 'ぎょくけいじまえ',
    "nameEn": 'Gyokukeiji mae',
    "lat": 34.885688,
    "lng": 136.069542,
    "transfers": [],
    "address": '滋賀県甲賀市信楽町勅旨2172-3',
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
    "id": "SKR-06",
    "lineId": "shigaraki",
    "number": 6,
    "name": "信楽",
    "nameKana": 'しがらき',
    "nameEn": 'Shigaraki',
    "lat": 34.876816,
    "lng": 136.061105,
    "transfers": [],
    "address": '滋賀県甲賀市信楽町長野192',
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
