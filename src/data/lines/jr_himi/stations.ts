import type { Station } from '../../../types';

export const JR_HIMI_STATIONS: Station[] = [
  {
    "id": "JRHM-01",
    "lineId": "jr_himi",
    "number": 1,
    "name": "高岡",
    "nameKana": 'たかおかえき',
    "nameEn": 'Takaoka',
    "lat": 36.741433,
    "lng": 137.014764,
    "transfers": [
      "あいの風とやま鉄道線",
      "JR城端線",
      "万葉線"
    ],
    "address": '富山県高岡市下関町6-1',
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
    "id": "JRHM-02",
    "lineId": "jr_himi",
    "number": 2,
    "name": "越中中川",
    "nameKana": 'えっちゅうなかがわ',
    "nameEn": 'Etchu-Nakagawa',
    "lat": 36.749729,
    "lng": 137.027811,
    "transfers": [],
    "address": '富山県高岡市中川1丁目3-7',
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
    "id": "JRHM-03",
    "lineId": "jr_himi",
    "number": 3,
    "name": "能町",
    "nameKana": 'のうまち',
    "nameEn": 'Nomachi',
    "lat": 36.768832,
    "lng": 137.039998,
    "transfers": [],
    "address": '富山県高岡市能町1438',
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
    "id": "JRHM-04",
    "lineId": "jr_himi",
    "number": 4,
    "name": "伏木",
    "nameKana": 'ふしき',
    "nameEn": 'Fushiki',
    "lat": 36.791905,
    "lng": 137.058283,
    "transfers": [],
    "address": '富山県高岡市伏木古国府1-20',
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
    "id": "JRHM-05",
    "lineId": "jr_himi",
    "number": 5,
    "name": "越中国分",
    "nameKana": 'えっちゅうこくぶ',
    "nameEn": 'Etchu-Kokubun',
    "lat": 36.805197,
    "lng": 137.050669,
    "transfers": [],
    "address": '富山県高岡市伏木国分2丁目5-8',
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
    "id": "JRHM-06",
    "lineId": "jr_himi",
    "number": 6,
    "name": "雨晴",
    "nameKana": 'あまはらし',
    "nameEn": 'Amaharashi',
    "lat": 36.816576,
    "lng": 137.037397,
    "transfers": [],
    "address": '富山県高岡市渋谷105',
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
    "id": "JRHM-07",
    "lineId": "jr_himi",
    "number": 7,
    "name": "島尾",
    "nameKana": 'しまお',
    "nameEn": 'Shimao',
    "lat": 36.828401,
    "lng": 137.01277,
    "transfers": [],
    "address": '富山県氷見市島尾2015',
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
    "id": "JRHM-08",
    "lineId": "jr_himi",
    "number": 8,
    "name": "氷見",
    "nameKana": 'ひみ',
    "nameEn": 'Himi',
    "lat": 36.849392,
    "lng": 136.990855,
    "transfers": [],
    "address": '富山県氷見市伊勢大町1丁目12-18',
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
