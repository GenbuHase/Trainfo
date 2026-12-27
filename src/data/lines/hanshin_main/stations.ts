import type { Station } from '../../../types';

export const HANSHIN_MAIN_STATIONS: Station[] = [
  {
    "id": "HS-01",
    "stationNumber": "HS01",
    "lineId": "hanshin_main",
    "number": 1,
    "name": "大阪梅田",
    "nameKana": 'おおさかうめだ',
    "nameEn": 'Osaka-Umeda',
    "lat": 34.701439,
    "lng": 135.49712,
    "transfers": [
      "JR大阪環状線",
      "JR京都線",
      "JR神戸線",
      "Osaka Metro御堂筋線",
      "Osaka Metro谷町線",
      "Osaka Metro四つ橋線",
      "阪急神戸本線",
      "阪急宝塚本線",
      "阪急京都本線"
    ],
    "address": '大阪府大阪市北区梅田3丁目大阪駅前地下街6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HS-02",
    "stationNumber": "HS02",
    "lineId": "hanshin_main",
    "number": 2,
    "name": "福島",
    "nameKana": 'ふくしま',
    "nameEn": 'Fukushima',
    "lat": 34.696038,
    "lng": 135.488222,
    "transfers": [],
    "address": '大阪府大阪市福島区福島六丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp'],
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
    "id": "HS-03",
    "stationNumber": "HS03",
    "lineId": "hanshin_main",
    "number": 3,
    "name": "野田",
    "nameKana": 'のだ',
    "nameEn": 'Noda',
    "lat": 34.694432,
    "lng": 135.476179,
    "transfers": [
      "Osaka Metro千日前線",
      "JR東西線"
    ],
    "address": '大阪府大阪市福島区吉野三丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express'],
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
    "id": "HS-04",
    "stationNumber": "HS04",
    "lineId": "hanshin_main",
    "number": 4,
    "name": "淀川",
    "nameKana": "よどがわ",
    "nameEn": 'Yodogawa',
    "lat": 34.696343,
    "lng": 135.465068,
    "transfers": [],
    "address": "大阪府大阪市福島区海老江",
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
    "id": "HS-05",
    "stationNumber": "HS05",
    "lineId": "hanshin_main",
    "number": 5,
    "name": "姫島",
    "nameKana": 'ひめじま',
    "nameEn": 'Himejima',
    "lat": 34.704359,
    "lng": 135.458291,
    "transfers": [],
    "address": '大阪府大阪市西淀川区姫里1丁目26-14',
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
    "id": "HS-06",
    "stationNumber": "HS06",
    "lineId": "hanshin_main",
    "number": 6,
    "name": "千船",
    "nameKana": 'ちぶね',
    "nameEn": 'Chibune',
    "lat": 34.712366,
    "lng": 135.445214,
    "transfers": [],
    "address": '大阪府大阪市西淀川区佃2丁目2-33',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp'],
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
    "id": "HS-07",
    "stationNumber": "HS07",
    "lineId": "hanshin_main",
    "number": 7,
    "name": "杭瀬",
    "nameKana": 'くいせ',
    "nameEn": 'Kuise',
    "lat": 34.718307,
    "lng": 135.438806,
    "transfers": [],
    "address": '兵庫県尼崎市杭瀬本町1丁目1-1',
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
    "id": "HS-08",
    "stationNumber": "HS08",
    "lineId": "hanshin_main",
    "number": 8,
    "name": "大物",
    "nameKana": 'だいもつ',
    "nameEn": 'Daimotsu',
    "lat": 34.716519,
    "lng": 135.42602,
    "transfers": [],
    "address": '兵庫県尼崎市大物町2丁目1-1',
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
    "id": "HS-09",
    "stationNumber": "HS09",
    "lineId": "hanshin_main",
    "number": 9,
    "name": "尼崎",
    "nameKana": 'あまがさき',
    "nameEn": 'Amagasaki',
    "lat": 34.718599,
    "lng": 135.41736,
    "transfers": [
      "阪神なんば線"
    ],
    "address": '兵庫県尼崎市御園町93',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HS-10",
    "stationNumber": "HS10",
    "lineId": "hanshin_main",
    "number": 10,
    "name": "出屋敷",
    "nameKana": 'でやしき',
    "nameEn": 'Deyashiki',
    "lat": 34.718196,
    "lng": 135.40453,
    "transfers": [],
    "address": '兵庫県尼崎市竹谷町2丁目35',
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
    "id": "HS-11",
    "stationNumber": "HS11",
    "lineId": "hanshin_main",
    "number": 11,
    "name": "尼崎センタープール前",
    "nameKana": 'あまがさきせんたーぷーるまえ',
    "nameEn": 'Amagasaki-Centerpool-Mae',
    "lat": 34.717906,
    "lng": 135.395393,
    "transfers": [],
    "address": '兵庫県尼崎市水明町',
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
    "id": "HS-12",
    "stationNumber": "HS12",
    "lineId": "hanshin_main",
    "number": 12,
    "name": "武庫川",
    "nameKana": 'むこがわ',
    "nameEn": 'Mukogawa',
    "lat": 34.718913,
    "lng": 135.38157,
    "transfers": [
      "阪神武庫川線"
    ],
    "address": '兵庫県尼崎市大庄西町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "HS-13",
    "stationNumber": "HS13",
    "lineId": "hanshin_main",
    "number": 13,
    "name": "鳴尾・武庫川女子大前",
    "nameKana": 'なるおむこがわじょしだいまえ',
    "nameEn": 'Naruo / Mukogawajoshidai-Mae',
    "lat": 34.719558,
    "lng": 135.370637,
    "transfers": [],
    "address": '兵庫県西宮市里中町3丁目13-18',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp'],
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
    "id": "HS-14",
    "stationNumber": "HS14",
    "lineId": "hanshin_main",
    "number": 14,
    "name": "甲子園",
    "nameKana": 'こうしえん',
    "nameEn": 'Koshien',
    "lat": 34.724061,
    "lng": 135.362888,
    "transfers": [],
    "address": '兵庫県西宮市甲子園七番町1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HS-15",
    "stationNumber": "HS15",
    "lineId": "hanshin_main",
    "number": 15,
    "name": "久寿川",
    "nameKana": 'くすがわ',
    "nameEn": 'Kusugawa',
    "lat": 34.727038,
    "lng": 135.356786,
    "transfers": [],
    "address": '兵庫県西宮市今津水波町12',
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
    "id": "HS-16",
    "stationNumber": "HS16",
    "lineId": "hanshin_main",
    "number": 16,
    "name": "今津",
    "nameKana": 'いまづ',
    "nameEn": 'Imazu',
    "lat": 34.730775,
    "lng": 135.351769,
    "transfers": [
      "阪急今津線（南線）"
    ],
    "address": '兵庫県西宮市今津曙町1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "HS-17",
    "stationNumber": "HS17",
    "lineId": "hanshin_main",
    "number": 17,
    "name": "西宮",
    "nameKana": 'にしのみや',
    "nameEn": 'Nishinomiya',
    "lat": 34.735649,
    "lng": 135.345239,
    "transfers": [],
    "address": '兵庫県西宮市池田町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HS-18",
    "stationNumber": "HS18",
    "lineId": "hanshin_main",
    "number": 18,
    "name": "打出",
    "nameKana": 'うちで',
    "nameEn": 'Uchide',
    "lat": 34.731647,
    "lng": 135.315506,
    "transfers": [],
    "address": '兵庫県芦屋市打出小槌町13-12',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_limited_exp'],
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
    "id": "HS-19",
    "stationNumber": "HS19",
    "lineId": "hanshin_main",
    "number": 19,
    "name": "芦屋",
    "nameKana": 'あしや',
    "nameEn": 'Ashiya',
    "lat": 34.729769,
    "lng": 135.309311,
    "transfers": [],
    "address": '兵庫県芦屋市船戸町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_exp",
      "express",
      "rapid_exp",
      "section_limited_exp",
      "limited_exp",
      "direct_limited_exp"
    ],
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
    "id": "HS-20",
    "stationNumber": "HS20",
    "lineId": "hanshin_main",
    "number": 20,
    "name": "深江",
    "nameKana": 'ふかえ',
    "nameEn": 'Fukae',
    "lat": 34.722713,
    "lng": 135.291599,
    "transfers": [],
    "address": '兵庫県神戸市東灘区深江北町4丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_limited_exp'],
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
    "id": "HS-21",
    "stationNumber": "HS21",
    "lineId": "hanshin_main",
    "number": 21,
    "name": "青木",
    "nameKana": 'おおぎ',
    "nameEn": 'Ogi',
    "lat": 34.717214,
    "lng": 135.280868,
    "transfers": [],
    "address": '兵庫県神戸市東灘区北青木3丁目2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'section_limited_exp'],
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
    "id": "HS-22",
    "stationNumber": "HS22",
    "lineId": "hanshin_main",
    "number": 22,
    "name": "魚崎",
    "nameKana": 'うおざき',
    "nameEn": 'Uozaki',
    "lat": 34.712635,
    "lng": 135.269334,
    "transfers": [
      "六甲ライナー"
    ],
    "address": '兵庫県神戸市東灘区魚崎中町4丁目7-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'section_limited_exp', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HS-23",
    "stationNumber": "HS23",
    "lineId": "hanshin_main",
    "number": 23,
    "name": "住吉",
    "nameKana": 'すみよし',
    "nameEn": 'Sumiyoshi',
    "lat": 34.71295,
    "lng": 135.261538,
    "transfers": [],
    "address": '兵庫県神戸市東灘区住吉本町一丁目',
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
    "id": "HS-24",
    "stationNumber": "HS24",
    "lineId": "hanshin_main",
    "number": 24,
    "name": "御影",
    "nameKana": 'みかげ',
    "nameEn": 'Mikage',
    "lat": 34.714886,
    "lng": 135.255588,
    "transfers": [],
    "address": '兵庫県神戸市東灘区御影本町4丁目12-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'section_limited_exp', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HS-25",
    "stationNumber": "HS25",
    "lineId": "hanshin_main",
    "number": 25,
    "name": "石屋川",
    "nameKana": 'いしやがわ',
    "nameEn": 'Ishiyagawa',
    "lat": 34.713424,
    "lng": 135.250003,
    "transfers": [],
    "address": '兵庫県神戸市東灘区御影石町',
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
    "id": "HS-26",
    "stationNumber": "HS26",
    "lineId": "hanshin_main",
    "number": 26,
    "name": "新在家",
    "nameKana": 'しんざいけ',
    "nameEn": 'Shinzaike',
    "lat": 34.710679,
    "lng": 135.240707,
    "transfers": [],
    "address": '兵庫県神戸市灘区新在家北町1丁目2-1',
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
    "id": "HS-27",
    "stationNumber": "HS27",
    "lineId": "hanshin_main",
    "number": 27,
    "name": "大石",
    "nameKana": 'おおいし',
    "nameEn": 'Oishi',
    "lat": 34.707712,
    "lng": 135.231032,
    "transfers": [],
    "address": '兵庫県神戸市灘区船寺通1丁目4-1',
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
    "id": "HS-28",
    "stationNumber": "HS28",
    "lineId": "hanshin_main",
    "number": 28,
    "name": "西灘",
    "nameKana": 'にしなだ',
    "nameEn": 'Nishinada',
    "lat": 34.705827,
    "lng": 135.224678,
    "transfers": [],
    "address": '兵庫県神戸市灘区都通5丁目5-1',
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
    "id": "HS-29",
    "stationNumber": "HS29",
    "lineId": "hanshin_main",
    "number": 29,
    "name": "岩屋",
    "nameKana": 'いわや',
    "nameEn": 'Iwaya',
    "lat": 34.704159,
    "lng": 135.218316,
    "transfers": [],
    "address": '兵庫県神戸市灘区岩屋北町4丁目1',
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
    "id": "HS-30",
    "stationNumber": "HS30",
    "lineId": "hanshin_main",
    "number": 30,
    "name": "春日野道",
    "nameKana": 'かすがのみち',
    "nameEn": 'Kasuganomichi',
    "lat": 34.699136,
    "lng": 135.208267,
    "transfers": [],
    "address": '兵庫県神戸市中央区吾妻通1-1-131',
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
    "id": "HS-31",
    "stationNumber": "HS31",
    "lineId": "hanshin_main",
    "number": 31,
    "name": "神戸三宮",
    "nameKana": 'こうべさんのみや',
    "nameEn": 'Kobe Sannomiya',
    "lat": 34.693601,
    "lng": 135.195574,
    "transfers": [
      "JR神戸線",
      "阪急神戸本線",
      "神戸市営地下鉄西神・山手線",
      "神戸市営地下鉄海岸線",
      "ポートライナー"
    ],
    "address": '兵庫県神戸市中央区小野柄通8丁目1-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_exp', 'limited_exp', 'direct_limited_exp'],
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
    "id": "HS-32",
    "stationNumber": "HS32",
    "lineId": "hanshin_main",
    "number": 32,
    "name": "元町",
    "nameKana": 'もとまち',
    "nameEn": 'Motomachi',
    "lat": 34.689405,
    "lng": 135.187315,
    "transfers": [
      "阪神神戸高速線",
      "JR神戸線"
    ],
    "address": '兵庫県神戸市中央区元町高架通',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp', 'direct_limited_exp'],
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
