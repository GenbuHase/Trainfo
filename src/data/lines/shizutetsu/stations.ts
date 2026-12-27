import type { Station } from '../../../types';

export const SHIZUTETSU_STATIONS: Station[] = [
  {
    "id": "SZT-01",
    "stationNumber": "S01",
    "lineId": "shizutetsu",
    "number": 1,
    "name": "新静岡",
    "nameKana": 'しんしずおか',
    "nameEn": 'Shin-shizuoka',
    "lat": 34.975933,
    "lng": 138.387764,
    "transfers": [
      "JR東海道本線（熱海～豊橋）",
      "JR東海道新幹線"
    ],
    "address": '静岡県静岡市葵区鷹匠1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp', 'express'],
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
    "id": "SZT-02",
    "stationNumber": "S02",
    "lineId": "shizutetsu",
    "number": 2,
    "name": "日吉町",
    "nameKana": 'ひよしちょう',
    "nameEn": 'Hiyoshicho',
    "lat": 34.977093,
    "lng": 138.391282,
    "transfers": [],
    "address": '静岡県静岡市葵区鷹匠2丁目22-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp'],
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
    "id": "SZT-03",
    "stationNumber": "S03",
    "lineId": "shizutetsu",
    "number": 3,
    "name": "音羽町",
    "nameKana": 'おとわちょう',
    "nameEn": 'Otowacho',
    "lat": 34.978422,
    "lng": 138.395953,
    "transfers": [],
    "address": '静岡県静岡市葵区音羽町20',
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
    "id": "SZT-04",
    "stationNumber": "S04",
    "lineId": "shizutetsu",
    "number": 4,
    "name": "春日町",
    "nameKana": 'かすがちょう',
    "nameEn": 'Kasugacho',
    "lat": 34.978496,
    "lng": 138.400937,
    "transfers": [],
    "address": '静岡県静岡市葵区春日2丁目11',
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
    "id": "SZT-05",
    "stationNumber": "S05",
    "lineId": "shizutetsu",
    "number": 5,
    "name": "柚木",
    "nameKana": 'ゆのき',
    "nameEn": 'Yunoki',
    "lat": 34.98194,
    "lng": 138.406155,
    "transfers": [],
    "address": '静岡県静岡市葵区宮前町',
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
    "id": "SZT-06",
    "stationNumber": "S06",
    "lineId": "shizutetsu",
    "number": 6,
    "name": "長沼",
    "nameKana": 'ながぬま',
    "nameEn": 'Naganuma',
    "lat": 34.988924,
    "lng": 138.412629,
    "transfers": [],
    "address": '静岡県静岡市葵区長沼1丁目1-1',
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
    "id": "SZT-07",
    "stationNumber": "S07",
    "lineId": "shizutetsu",
    "number": 7,
    "name": "古庄",
    "nameKana": 'ふるしょう',
    "nameEn": 'Furusho',
    "lat": 34.992784,
    "lng": 138.419377,
    "transfers": [],
    "address": '静岡県静岡市葵区古庄3丁目424-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp'],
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
    "id": "SZT-08",
    "stationNumber": "S08",
    "lineId": "shizutetsu",
    "number": 8,
    "name": "県総合運動場",
    "nameKana": 'けんそうごううんどうじょう',
    "nameEn": 'Pref. Sports Park',
    "lat": 34.993433,
    "lng": 138.43016,
    "transfers": [],
    "address": '静岡県静岡市駿河区国吉田3丁目1',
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
    "id": "SZT-09",
    "stationNumber": "S09",
    "lineId": "shizutetsu",
    "number": 9,
    "name": "県立美術館前",
    "nameKana": 'けんりつびじゅつかんまえ',
    "nameEn": 'Pref. Art Museum',
    "lat": 34.997287,
    "lng": 138.437834,
    "transfers": [],
    "address": '静岡県静岡市清水区中之郷2丁目29-8',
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
    "id": "SZT-10",
    "stationNumber": "S10",
    "lineId": "shizutetsu",
    "number": 10,
    "name": "草薙",
    "nameKana": 'くさなぎ',
    "nameEn": 'Kusanagi',
    "lat": 35.00147,
    "lng": 138.442646,
    "transfers": [
      "JR東海道本線（熱海～豊橋）"
    ],
    "address": '静岡県静岡市清水区草薙一丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp', 'express'],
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
    "id": "SZT-11",
    "stationNumber": "S11",
    "lineId": "shizutetsu",
    "number": 11,
    "name": "御門台",
    "nameKana": 'みかどだい',
    "nameEn": 'Mikadodai',
    "lat": 35.007827,
    "lng": 138.452395,
    "transfers": [],
    "address": '静岡県静岡市清水区七ツ新屋1丁目10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp', 'express'],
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
    "id": "SZT-12",
    "stationNumber": "S12",
    "lineId": "shizutetsu",
    "number": 12,
    "name": "狐ヶ崎",
    "nameKana": 'きつねがさき',
    "nameEn": 'Kitsunegasaki',
    "lat": 35.011468,
    "lng": 138.459372,
    "transfers": [],
    "address": '静岡県静岡市清水区吉川10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp', 'express'],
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
    "id": "SZT-13",
    "stationNumber": "S13",
    "lineId": "shizutetsu",
    "number": 13,
    "name": "桜橋",
    "nameKana": 'さくらばし',
    "nameEn": 'Sakurabashi',
    "lat": 35.013061,
    "lng": 138.47747,
    "transfers": [],
    "address": '静岡県静岡市清水区春日1丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp', 'express'],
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
    "id": "SZT-14",
    "stationNumber": "S14",
    "lineId": "shizutetsu",
    "number": 14,
    "name": "入江岡",
    "nameKana": 'いりえおか',
    "nameEn": 'Irieoka',
    "lat": 35.014826,
    "lng": 138.481073,
    "transfers": [],
    "address": '静岡県静岡市清水区浜田町5',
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
    "id": "SZT-15",
    "stationNumber": "S15",
    "lineId": "shizutetsu",
    "number": 15,
    "name": "新清水",
    "nameKana": 'しんしみず',
    "nameEn": 'Shin-shimizu',
    "lat": 35.017121,
    "lng": 138.487744,
    "transfers": [
      "JR東海道本線（熱海～豊橋）"
    ],
    "address": '静岡県静岡市清水区相生町2-28',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'commuter_exp', 'express'],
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
