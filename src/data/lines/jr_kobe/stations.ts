import type { Station } from '../../../types';

export const JR_KOBE_STATIONS: Station[] = [
  {
    "id": "JR-A47",
    "stationNumber": "JR-A47",
    "lineId": "jr_kobe",
    "number": 47,
    "name": "大阪",
    "nameKana": "おおさか",
    "nameEn": "Osaka",
    "lat": 34.70169,
    "lng": 135.49322,
    "transfers": [
      "JR大阪環状線",
      "JR東西線",
      "JR宝塚線",
      "Osaka Metro御堂筋線",
      "Osaka Metro四つ橋線",
      "Osaka Metro谷町線",
      "阪急神戸本線",
      "阪急宝塚本線",
      "阪急京都本線",
      "阪神本線"
    ],
    "address": "大阪府大阪市北区梅田三丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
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
    "id": "JR-A48",
    "stationNumber": "JR-A48",
    "lineId": "jr_kobe",
    "number": 48,
    "name": "塚本",
    "nameKana": "つかもと",
    "nameEn": "Tsukamoto",
    "lat": 34.7123,
    "lng": 135.46928,
    "transfers": [],
    "address": "大阪府大阪市淀川区塚本二丁目",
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
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A49",
    "stationNumber": "JR-A49",
    "lineId": "jr_kobe",
    "number": 49,
    "name": "尼崎",
    "nameKana": "あまがさき",
    "nameEn": "Amagasaki",
    "lat": 34.73167,
    "lng": 135.4329,
    "transfers": [
      "JR東西線",
      "JR宝塚線"
    ],
    "address": "兵庫県尼崎市潮江一丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
    ],
    "isMajor": true,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A50",
    "stationNumber": "JR-A50",
    "lineId": "jr_kobe",
    "number": 50,
    "name": "立花",
    "nameKana": "たちばな",
    "nameEn": "Tachibana",
    "lat": 34.73774,
    "lng": 135.40036,
    "transfers": [],
    "address": "兵庫県尼崎市立花町一丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A51",
    "stationNumber": "JR-A51",
    "lineId": "jr_kobe",
    "number": 51,
    "name": "甲子園口",
    "nameKana": "こうしえんぐち",
    "nameEn": "Koshienguchi",
    "lat": 34.73907,
    "lng": 135.37539,
    "transfers": [],
    "address": "兵庫県西宮市甲子園口北町",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A52",
    "stationNumber": "JR-A52",
    "lineId": "jr_kobe",
    "number": 52,
    "name": "西宮",
    "nameKana": "にしのみや",
    "nameEn": "Nishinomiya",
    "lat": 34.73901,
    "lng": 135.34728,
    "transfers": [],
    "address": "兵庫県西宮市池田町",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A53",
    "stationNumber": "JR-A53",
    "lineId": "jr_kobe",
    "number": 53,
    "name": "さくら夙川",
    "nameKana": "さくらしゅくがわ",
    "nameEn": "Sakura-Shukugawa",
    "lat": 34.73903,
    "lng": 135.33128,
    "transfers": [],
    "address": "兵庫県西宮市神楽町",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A54",
    "stationNumber": "JR-A54",
    "lineId": "jr_kobe",
    "number": 54,
    "name": "芦屋",
    "nameKana": "あしや",
    "nameEn": "Ashiya",
    "lat": 34.73412,
    "lng": 135.30662,
    "transfers": [],
    "address": "兵庫県芦屋市船戸町",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'new_rapid', 'limited_exp'],
    "isMajor": true,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A55",
    "stationNumber": "JR-A55",
    "lineId": "jr_kobe",
    "number": 55,
    "name": "甲南山手",
    "nameKana": "こうなんやまて",
    "nameEn": "Konan-Yamate",
    "lat": 34.73039,
    "lng": 135.29169,
    "transfers": [],
    "address": "兵庫県神戸市東灘区森北町一丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A56",
    "stationNumber": "JR-A56",
    "lineId": "jr_kobe",
    "number": 56,
    "name": "摂津本山",
    "nameKana": "せっつもとやま",
    "nameEn": "Settsu-Motoyama",
    "lat": 34.72659,
    "lng": 135.27671,
    "transfers": [],
    "address": "兵庫県神戸市東灘区岡本一丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A57",
    "stationNumber": "JR-A57",
    "lineId": "jr_kobe",
    "number": 57,
    "name": "住吉",
    "nameKana": "すみよし",
    "nameEn": "Sumiyoshi",
    "lat": 34.71976,
    "lng": 135.26268,
    "transfers": [
      "六甲ライナー"
    ],
    "address": "兵庫県神戸市東灘区住吉本町一丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A58",
    "stationNumber": "JR-A58",
    "lineId": "jr_kobe",
    "number": 58,
    "name": "六甲道",
    "nameKana": "ろっこうみち",
    "nameEn": "Rokkomichi",
    "lat": 34.71436,
    "lng": 135.23776,
    "transfers": [],
    "address": "兵庫県神戸市灘区永手町五丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A59",
    "stationNumber": "JR-A59",
    "lineId": "jr_kobe",
    "number": 59,
    "name": "摩耶",
    "nameKana": "まや",
    "nameEn": "Maya",
    "lat": 34.708497,
    "lng": 135.224692,
    "transfers": [],
    "address": "兵庫県神戸市灘区灘南通五丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A60",
    "stationNumber": "JR-A60",
    "lineId": "jr_kobe",
    "number": 60,
    "name": "灘",
    "nameKana": "なだ",
    "nameEn": "Nada",
    "lat": 34.70569,
    "lng": 135.21576,
    "transfers": [],
    "address": "兵庫県神戸市灘区岩屋北町七丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A61",
    "stationNumber": "JR-A61",
    "lineId": "jr_kobe",
    "number": 61,
    "name": "三ノ宮",
    "nameKana": "さんのみや",
    "nameEn": "Sannomiya",
    "lat": 34.69356,
    "lng": 135.19375,
    "transfers": [
      "阪急神戸本線",
      "阪神本線",
      "神戸市営地下鉄西神・山手線",
      "神戸市営地下鉄海岸線",
      "ポートライナー"
    ],
    "address": "兵庫県神戸市中央区加納町四丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
    ],
    "isMajor": true,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A62",
    "stationNumber": "JR-A62",
    "lineId": "jr_kobe",
    "number": 62,
    "name": "元町",
    "nameKana": "もとまち",
    "nameEn": "Motomachi",
    "lat": 34.6896,
    "lng": 135.18748,
    "transfers": [
      "阪神本線",
      "神戸高速線"
    ],
    "address": "兵庫県神戸市中央区元町高架通",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A63",
    "stationNumber": "JR-A63",
    "lineId": "jr_kobe",
    "number": 63,
    "name": "神戸",
    "nameKana": "こうべ",
    "nameEn": "Kobe",
    "lat": 34.67787,
    "lng": 135.17806,
    "transfers": [
      "JR山陽本線",
      "神戸市営地下鉄海岸線",
      "神戸高速線"
    ],
    "address": "兵庫県神戸市中央区相生町四丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
    ],
    "isMajor": true,
    "facilities": {
      "elevator": false,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": false,
      "ticketOffice": true
    }
  },
  {
    "id": "JR-A64",
    "stationNumber": "JR-A64",
    "lineId": "jr_kobe",
    "number": 64,
    "name": "兵庫",
    "nameKana": "ひょうご",
    "nameEn": "Hyogo",
    "lat": 34.667828,
    "lng": 135.164145,
    "transfers": [],
    "address": '兵庫県神戸市兵庫区駅南通五丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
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
    "id": "JR-A65",
    "stationNumber": "JR-A65",
    "lineId": "jr_kobe",
    "number": 65,
    "name": "新長田",
    "nameKana": "しんながた",
    "nameEn": "Shin-Nagata",
    "lat": 34.658206,
    "lng": 135.146127,
    "transfers": [],
    "address": '兵庫県神戸市長田区松野通1丁目1-12',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "JR-A66",
    "stationNumber": "JR-A66",
    "lineId": "jr_kobe",
    "number": 66,
    "name": "鷹取",
    "nameKana": "たかとり",
    "nameEn": "Takatori",
    "lat": 34.651725,
    "lng": 135.135407,
    "transfers": [],
    "address": '兵庫県神戸市須磨区大池町5丁目1-10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "JR-A67",
    "stationNumber": "JR-A67",
    "lineId": "jr_kobe",
    "number": 67,
    "name": "須磨海浜公園",
    "nameKana": "すまかいひんこうえん",
    "nameEn": "Suma-Kaihinkoen",
    "lat": 34.647182,
    "lng": 135.126616,
    "transfers": [],
    "address": '兵庫県神戸市須磨区松風町5丁目2-43',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "JR-A68",
    "stationNumber": "JR-A68",
    "lineId": "jr_kobe",
    "number": 68,
    "name": "須磨",
    "nameKana": "すま",
    "nameEn": "Suma",
    "lat": 34.642255,
    "lng": 135.112551,
    "transfers": [],
    "address": '兵庫県神戸市須磨区須磨浦通4丁目2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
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
    "id": "JR-A69",
    "stationNumber": "JR-A69",
    "lineId": "jr_kobe",
    "number": 69,
    "name": "塩屋",
    "nameKana": "しおや",
    "nameEn": "Shioya",
    "lat": 34.633683,
    "lng": 135.083563,
    "transfers": [],
    "address": '兵庫県神戸市垂水区塩屋町1丁目2-16',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "JR-A70",
    "stationNumber": "JR-A70",
    "lineId": "jr_kobe",
    "number": 70,
    "name": "垂水",
    "nameKana": "たるみ",
    "nameEn": "Tarumi",
    "lat": 34.629239,
    "lng": 135.053861,
    "transfers": [],
    "address": '兵庫県神戸市垂水区神田町1-20',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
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
    "id": "JR-A71",
    "stationNumber": "JR-A71",
    "lineId": "jr_kobe",
    "number": 71,
    "name": "舞子",
    "nameKana": "まいこ",
    "nameEn": "Maiko",
    "lat": 34.633485,
    "lng": 135.033772,
    "transfers": [],
    "address": '兵庫県神戸市垂水区東舞子町3-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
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
    "id": "JR-A72",
    "stationNumber": "JR-A72",
    "lineId": "jr_kobe",
    "number": 72,
    "name": "朝霧",
    "nameKana": "あさぎり",
    "nameEn": "Asagiri",
    "lat": 34.64413,
    "lng": 135.01709,
    "transfers": [],
    "address": '兵庫県明石市朝霧南町1丁目238',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "JR-A73",
    "stationNumber": "JR-A73",
    "lineId": "jr_kobe",
    "number": 73,
    "name": "明石",
    "nameKana": "あかし",
    "nameEn": "Akashi",
    "lat": 34.649112,
    "lng": 134.99278,
    "transfers": [],
    "address": '兵庫県明石市大明石町1丁目1番-23',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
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
    "id": "JR-A74",
    "stationNumber": "JR-A74",
    "lineId": "jr_kobe",
    "number": 74,
    "name": "西明石",
    "nameKana": "にしあかし",
    "nameEn": "Nishi-Akashi",
    "lat": 34.66611,
    "lng": 134.960067,
    "transfers": [],
    "address": '兵庫県明石市小久保二丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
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
    "id": "JR-A75",
    "stationNumber": "JR-A75",
    "lineId": "jr_kobe",
    "number": 75,
    "name": "大久保",
    "nameKana": "おおくぼ",
    "nameEn": "Okubo",
    "lat": 34.682313,
    "lng": 134.938742,
    "transfers": [],
    "address": '兵庫県明石市大久保町大久保町20',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid', 'limited_exp'],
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
    "id": "JR-A76",
    "stationNumber": "JR-A76",
    "lineId": "jr_kobe",
    "number": 76,
    "name": "魚住",
    "nameKana": "うおずみ",
    "nameEn": "Uozumi",
    "lat": 34.696478,
    "lng": 134.906005,
    "transfers": [],
    "address": '兵庫県明石市魚住町中尾607-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A77",
    "stationNumber": "JR-A77",
    "lineId": "jr_kobe",
    "number": 77,
    "name": "土山",
    "nameKana": "つちやま",
    "nameEn": "Tsuchiyama",
    "lat": 34.720575,
    "lng": 134.888906,
    "transfers": [],
    "address": '兵庫県加古郡播磨町野添1616-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A78",
    "stationNumber": "JR-A78",
    "lineId": "jr_kobe",
    "number": 78,
    "name": "東加古川",
    "nameKana": "ひがしかこがわ",
    "nameEn": "Higashi-Kakogawa",
    "lat": 34.745866,
    "lng": 134.869203,
    "transfers": [],
    "address": '兵庫県加古川市平岡町新在家1498',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A79",
    "stationNumber": "JR-A79",
    "lineId": "jr_kobe",
    "number": 79,
    "name": "加古川",
    "nameKana": "かこがわ",
    "nameEn": "Kakogawa",
    "lat": 34.767768,
    "lng": 134.839425,
    "transfers": [
      "JR加古川線"
    ],
    "address": '兵庫県加古川市加古川町篠原町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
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
    "id": "JR-A80",
    "stationNumber": "JR-A80",
    "lineId": "jr_kobe",
    "number": 80,
    "name": "宝殿",
    "nameKana": "ほうでん",
    "nameEn": "Hoden",
    "lat": 34.784741,
    "lng": 134.812558,
    "transfers": [],
    "address": '兵庫県高砂市神爪1丁目15-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A81",
    "stationNumber": "JR-A81",
    "lineId": "jr_kobe",
    "number": 81,
    "name": "曽根",
    "nameKana": "そね",
    "nameEn": "Sone",
    "lat": 34.79302,
    "lng": 134.770015,
    "transfers": [],
    "address": '兵庫県高砂市阿弥陀1丁目6-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A82",
    "stationNumber": "JR-A82",
    "lineId": "jr_kobe",
    "number": 82,
    "name": "ひめじ別所",
    "nameKana": "ひめじべっしょ",
    "nameEn": "Himeji-Bessho",
    "lat": 34.805464,
    "lng": 134.753166,
    "transfers": [],
    "address": '兵庫県姫路市別所町別所2丁目10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A83",
    "stationNumber": "JR-A83",
    "lineId": "jr_kobe",
    "number": 83,
    "name": "御着",
    "nameKana": "ごちゃく",
    "nameEn": "Gochaku",
    "lat": 34.817025,
    "lng": 134.735093,
    "transfers": [],
    "address": '兵庫県姫路市御国野町御着292',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A84",
    "stationNumber": "JR-A84",
    "lineId": "jr_kobe",
    "number": 84,
    "name": "東姫路",
    "nameKana": "ひがしひめじ",
    "nameEn": "Higashi-Himeji",
    "lat": 34.824375,
    "lng": 134.710731,
    "transfers": [],
    "address": '兵庫県姫路市市之郷1046-26',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "JR-A85",
    "stationNumber": "JR-A85",
    "lineId": "jr_kobe",
    "number": 85,
    "name": "姫路",
    "nameKana": "ひめじ",
    "nameEn": "Himeji",
    "lat": 34.826698,
    "lng": 134.690571,
    "transfers": [
      "JR山陽新幹線",
      "JR山陽本線（姫路～上郡）",
      "JR播但線",
      "JR姫新線",
      "山陽電鉄本線"
    ],
    "address": '兵庫県姫路市南駅前町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "new_rapid",
      "limited_exp"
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
