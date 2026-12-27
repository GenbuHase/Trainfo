import type { Station } from '../../../types';

export const HANKYU_TAKARAZUKA_STATIONS: Station[] = [
  {
    "id": "HKT-01",
    "stationNumber": "HK-01",
    "lineId": "hankyu_takarazuka",
    "number": 1,
    "name": "大阪梅田",
    "nameKana": 'おおさかうめだ',
    "nameEn": 'Osaka-Umeda',
    "lat": 34.705412,
    "lng": 135.498318,
    "transfers": [
      "阪急神戸本線",
      "阪急京都本線",
      "JR大阪環状線",
      "JR京都線",
      "JR神戸線",
      "Osaka Metro御堂筋線",
      "阪神本線"
    ],
    "address": '大阪府大阪市北区芝田1丁目1-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKT-02",
    "stationNumber": "HK-02",
    "lineId": "hankyu_takarazuka",
    "number": 2,
    "name": "中津",
    "nameKana": 'なかつ',
    "nameEn": 'Nakatsu',
    "lat": 34.709924,
    "lng": 135.492374,
    "transfers": [],
    "address": '大阪府大阪市北区中津1丁目13-19',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "HKT-03",
    "stationNumber": "HK-03",
    "lineId": "hankyu_takarazuka",
    "number": 3,
    "name": "十三",
    "nameKana": 'じゅうそう',
    "nameEn": 'Juso',
    "lat": 34.720498,
    "lng": 135.482335,
    "transfers": [
      "阪急神戸本線",
      "阪急京都本線"
    ],
    "address": '大阪府大阪市淀川区十三東2丁目12-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKT-04",
    "stationNumber": "HK-41",
    "lineId": "hankyu_takarazuka",
    "number": 4,
    "name": "三国",
    "nameKana": 'みくに',
    "nameEn": 'Mikuni',
    "lat": 34.737554,
    "lng": 135.482918,
    "transfers": [],
    "address": '大阪府大阪市淀川区三国本町3丁目37-1',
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
    "id": "HKT-05",
    "stationNumber": "HK-42",
    "lineId": "hankyu_takarazuka",
    "number": 5,
    "name": "庄内",
    "nameKana": 'しょうない',
    "nameEn": 'Shōnai',
    "lat": 34.75026,
    "lng": 135.475024,
    "transfers": [],
    "address": '大阪府豊中市庄内東町1丁目10',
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
    "id": "HKT-06",
    "stationNumber": "HK-43",
    "lineId": "hankyu_takarazuka",
    "number": 6,
    "name": "服部天神",
    "nameKana": 'はっとりてんじん',
    "nameEn": 'Hattori-tenjin',
    "lat": 34.762987,
    "lng": 135.475116,
    "transfers": [],
    "address": '大阪府豊中市服部元町1丁目1-1',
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
    "id": "HKT-07",
    "stationNumber": "HK-44",
    "lineId": "hankyu_takarazuka",
    "number": 7,
    "name": "曽根",
    "nameKana": 'そね',
    "nameEn": 'Sone',
    "lat": 34.771497,
    "lng": 135.467613,
    "transfers": [],
    "address": '大阪府豊中市曽根東町3丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp'],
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
    "id": "HKT-08",
    "stationNumber": "HK-45",
    "lineId": "hankyu_takarazuka",
    "number": 8,
    "name": "岡町",
    "nameKana": 'おかまち',
    "nameEn": 'Okamachi',
    "lat": 34.77917,
    "lng": 135.465066,
    "transfers": [],
    "address": '大阪府豊中市中桜塚1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp'],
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
    "id": "HKT-09",
    "stationNumber": "HK-46",
    "lineId": "hankyu_takarazuka",
    "number": 9,
    "name": "豊中",
    "nameKana": 'とよなか',
    "nameEn": 'Toyonaka',
    "lat": 34.787591,
    "lng": 135.461103,
    "transfers": [],
    "address": '大阪府豊中市本町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express', 'commuter_limited_exp'],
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
    "id": "HKT-10",
    "stationNumber": "HK-47",
    "lineId": "hankyu_takarazuka",
    "number": 10,
    "name": "蛍池",
    "nameKana": 'ほたるがいけ',
    "nameEn": 'Hotarugaike',
    "lat": 34.793929,
    "lng": 135.449638,
    "transfers": [
      "大阪モノレール本線"
    ],
    "address": '大阪府豊中市螢池東町1丁目5-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express'],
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
    "id": "HKT-11",
    "stationNumber": "HK-48",
    "lineId": "hankyu_takarazuka",
    "number": 11,
    "name": "石橋阪大前",
    "nameKana": 'いしばしはんだいまえ',
    "nameEn": 'Ishibashi Handai-mae',
    "lat": 34.807996,
    "lng": 135.445586,
    "transfers": [
      "阪急箕面線"
    ],
    "address": '大阪府池田市石橋2丁目18-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKT-12",
    "stationNumber": "HK-49",
    "lineId": "hankyu_takarazuka",
    "number": 12,
    "name": "池田",
    "nameKana": 'いけだ',
    "nameEn": 'Ikeda',
    "lat": 34.821511,
    "lng": 135.425733,
    "transfers": [],
    "address": '大阪府池田市栄町1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKT-13",
    "stationNumber": "HK-50",
    "lineId": "hankyu_takarazuka",
    "number": 13,
    "name": "川西能勢口",
    "nameKana": 'かわにしのせぐち',
    "nameEn": 'Kawanishi-Noseguchi',
    "lat": 34.827466,
    "lng": 135.414165,
    "transfers": [
      "能勢電鉄妙見線",
      "JR宝塚線"
    ],
    "address": '兵庫県川西市栄町20-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express', 'limited_exp', 'commuter_limited_exp'],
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
    "id": "HKT-14",
    "stationNumber": "HK-51",
    "lineId": "hankyu_takarazuka",
    "number": 14,
    "name": "雲雀丘花屋敷",
    "nameKana": 'ひばりがおかはなやしき',
    "nameEn": 'Hibarigaoka-Hanayashiki',
    "lat": 34.827197,
    "lng": 135.40274,
    "transfers": [],
    "address": '兵庫県宝塚市雲雀丘1丁目1-10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express'],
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
    "id": "HKT-15",
    "stationNumber": "HK-52",
    "lineId": "hankyu_takarazuka",
    "number": 15,
    "name": "山本",
    "nameKana": 'やまもと',
    "nameEn": 'Yamamoto',
    "lat": 34.822059,
    "lng": 135.388616,
    "transfers": [],
    "address": '兵庫県宝塚市平井1丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express'],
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
    "id": "HKT-16",
    "stationNumber": "HK-53",
    "lineId": "hankyu_takarazuka",
    "number": 16,
    "name": "中山観音",
    "nameKana": 'なかやまかんのん',
    "nameEn": 'Nakayama-kannon',
    "lat": 34.819609,
    "lng": 135.369288,
    "transfers": [],
    "address": '兵庫県宝塚市中山寺2丁目7-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express'],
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
    "id": "HKT-17",
    "stationNumber": "HK-54",
    "lineId": "hankyu_takarazuka",
    "number": 17,
    "name": "売布神社",
    "nameKana": 'めふじんじゃ',
    "nameEn": 'Mefu-jinja',
    "lat": 34.815783,
    "lng": 135.361341,
    "transfers": [],
    "address": '兵庫県宝塚市売布2丁目14-30',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express'],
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
    "id": "HKT-18",
    "stationNumber": "HK-55",
    "lineId": "hankyu_takarazuka",
    "number": 18,
    "name": "清荒神",
    "nameKana": 'きよしこうじん',
    "nameEn": 'Kiyoshikōjin',
    "lat": 34.811271,
    "lng": 135.353307,
    "transfers": [],
    "address": '兵庫県宝塚市清荒神1丁目9-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express'],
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
    "id": "HKT-19",
    "stationNumber": "HK-56",
    "lineId": "hankyu_takarazuka",
    "number": 19,
    "name": "宝塚",
    "nameKana": 'たからづか',
    "nameEn": 'Takarazuka',
    "lat": 34.810935,
    "lng": 135.339965,
    "transfers": [
      "阪急今津線（北線）",
      "JR宝塚線"
    ],
    "address": '兵庫県宝塚市栄町二丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'commuter_exp', 'express'],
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
