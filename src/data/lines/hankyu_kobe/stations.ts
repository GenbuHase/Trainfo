import type { Station } from '../../../types';

export const HANKYU_KOBE_STATIONS: Station[] = [
  {
    "id": "HK-01",
    "stationNumber": "HK-01",
    "lineId": "hankyu_kobe",
    "number": 1,
    "name": "大阪梅田",
    "nameKana": 'おおさかうめだ',
    "nameEn": 'Osaka-Umeda',
    "lat": 34.705378,
    "lng": 135.498085,
    "transfers": [
      "阪急宝塚本線",
      "阪急京都本線",
      "JR大阪環状線",
      "JR京都線",
      "JR神戸線",
      "Osaka Metro御堂筋線",
      "Osaka Metro谷町線",
      "Osaka Metro四つ橋線",
      "阪神本線"
    ],
    "address": '大阪府大阪市北区芝田1丁目1-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HK-02",
    "stationNumber": "HK-02",
    "lineId": "hankyu_kobe",
    "number": 2,
    "name": "中津",
    "nameKana": 'なかつ',
    "nameEn": 'Nakatsu',
    "lat": 34.709896,
    "lng": 135.492368,
    "transfers": [],
    "address": '大阪府大阪市北区中津1丁目13-19',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "HK-03",
    "stationNumber": "HK-03",
    "lineId": "hankyu_kobe",
    "number": 3,
    "name": "十三",
    "nameKana": 'じゅうそう',
    "nameEn": 'Juso',
    "lat": 34.720433,
    "lng": 135.482087,
    "transfers": [
      "阪急宝塚本線",
      "阪急京都本線"
    ],
    "address": '大阪府大阪市淀川区十三東2丁目12-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HK-04",
    "stationNumber": "HK-04",
    "lineId": "hankyu_kobe",
    "number": 4,
    "name": "神崎川",
    "nameKana": 'かんざきがわ',
    "nameEn": 'Kanzakigawa',
    "lat": 34.732348,
    "lng": 135.472895,
    "transfers": [],
    "address": '大阪府大阪市淀川区新高6丁目14-16',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "HK-05",
    "stationNumber": "HK-05",
    "lineId": "hankyu_kobe",
    "number": 5,
    "name": "園田",
    "nameKana": 'そのだ',
    "nameEn": 'Sonoda',
    "lat": 34.751981,
    "lng": 135.448082,
    "transfers": [],
    "address": '兵庫県尼崎市東園田町9丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "HK-06",
    "stationNumber": "HK-06",
    "lineId": "hankyu_kobe",
    "number": 6,
    "name": "塚口",
    "nameKana": 'つかぐち',
    "nameEn": 'Tsukaguchi',
    "lat": 34.752917,
    "lng": 135.416268,
    "transfers": [
      "阪急伊丹線"
    ],
    "address": '兵庫県尼崎市上坂部一丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'semi_limited_exp', 'commuter_limited_exp'],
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
    "id": "HK-07",
    "stationNumber": "HK-07",
    "lineId": "hankyu_kobe",
    "number": 7,
    "name": "武庫之荘",
    "nameKana": 'むこのそう',
    "nameEn": 'Mukonoso',
    "lat": 34.751537,
    "lng": 135.39337,
    "transfers": [],
    "address": '兵庫県尼崎市南武庫之荘1丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "HK-08",
    "stationNumber": "HK-08",
    "lineId": "hankyu_kobe",
    "number": 8,
    "name": "西宮北口",
    "nameKana": 'にしのみやきたぐち',
    "nameEn": 'Nishinomiya-Kitaguchi',
    "lat": 34.745949,
    "lng": 135.356808,
    "transfers": [
      "阪急今津線（北線）",
      "阪急今津線（南線）"
    ],
    "address": '兵庫県西宮市高松町6-20',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HK-09",
    "stationNumber": "HK-09",
    "lineId": "hankyu_kobe",
    "number": 9,
    "name": "夙川",
    "nameKana": 'しゅくがわ',
    "nameEn": 'Shukugawa',
    "lat": 34.742258,
    "lng": 135.328158,
    "transfers": [
      "阪急甲陽線"
    ],
    "address": '兵庫県西宮市羽衣町9-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HK-10",
    "stationNumber": "HK-10",
    "lineId": "hankyu_kobe",
    "number": 10,
    "name": "芦屋川",
    "nameKana": 'あしやがわ',
    "nameEn": 'Ashiyagawa',
    "lat": 34.736365,
    "lng": 135.300706,
    "transfers": [],
    "address": '兵庫県芦屋市西山町1-10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "HK-11",
    "stationNumber": "HK-11",
    "lineId": "hankyu_kobe",
    "number": 11,
    "name": "岡本",
    "nameKana": 'おかもと',
    "nameEn": 'Okamoto',
    "lat": 34.729164,
    "lng": 135.275905,
    "transfers": [],
    "address": '兵庫県神戸市東灘区岡本5丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HK-12",
    "stationNumber": "HK-12",
    "lineId": "hankyu_kobe",
    "number": 12,
    "name": "御影",
    "nameKana": 'みかげ',
    "nameEn": 'Mikage',
    "lat": 34.724669,
    "lng": 135.252594,
    "transfers": [],
    "address": '兵庫県神戸市東灘区御影2丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "HK-13",
    "stationNumber": "HK-13",
    "lineId": "hankyu_kobe",
    "number": 13,
    "name": "六甲",
    "nameKana": 'ろっこう',
    "nameEn": 'Rokko',
    "lat": 34.719764,
    "lng": 135.234474,
    "transfers": [],
    "address": '兵庫県神戸市灘区宮山町3丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'semi_limited_exp'],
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
    "id": "HK-14",
    "stationNumber": "HK-14",
    "lineId": "hankyu_kobe",
    "number": 14,
    "name": "王子公園",
    "nameKana": 'おうじこうえん',
    "nameEn": 'Ojikoen',
    "lat": 34.710173,
    "lng": 135.218485,
    "transfers": [],
    "address": '兵庫県神戸市灘区王子町1丁目4-20',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "HK-15",
    "stationNumber": "HK-15",
    "lineId": "hankyu_kobe",
    "number": 15,
    "name": "春日野道",
    "nameKana": 'かすがのみち',
    "nameEn": 'Kasuganomichi',
    "lat": 34.703055,
    "lng": 135.205345,
    "transfers": [],
    "address": '兵庫県神戸市中央区国香通1丁目25-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "HK-16",
    "stationNumber": "HK-16",
    "lineId": "hankyu_kobe",
    "number": 16,
    "name": "神戸三宮",
    "nameKana": 'こうべさんのみや',
    "nameEn": 'Kobe-Sannomiya',
    "lat": 34.693111,
    "lng": 135.192941,
    "transfers": [
      "阪急神戸高速線",
      "JR神戸線",
      "阪神本線",
      "神戸市営地下鉄西神・山手線",
      "神戸市営地下鉄海岸線",
      "ポートライナー"
    ],
    "address": '兵庫県神戸市中央区加納町4丁目2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'semi_limited_exp', 'limited_exp', 'commuter_limited_exp'],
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
