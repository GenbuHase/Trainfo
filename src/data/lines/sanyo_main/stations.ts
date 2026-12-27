import type { Station } from '../../../types';

export const SANYO_MAIN_STATIONS: Station[] = [
  {
    "id": "SY-01",
    "stationNumber": "SY01",
    "lineId": "sanyo_main",
    "number": 1,
    "name": "西代",
    "nameKana": 'にしだい',
    "nameEn": 'Nishidai',
    "lat": 34.662432,
    "lng": 135.144111,
    "transfers": [
      "阪神神戸高速線"
    ],
    "address": '兵庫県神戸市長田区御屋敷通2丁目6-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
      "limited_exp",
      "direct_limited_exp"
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
    "id": "SY-02",
    "stationNumber": "SY02",
    "lineId": "sanyo_main",
    "number": 2,
    "name": "板宿",
    "nameKana": 'いたやど',
    "nameEn": 'Itayado',
    "lat": 34.660167,
    "lng": 135.133257,
    "transfers": [
      "神戸市営地下鉄西神・山手線"
    ],
    "address": '兵庫県神戸市須磨区平田町3丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
      "limited_exp",
      "direct_limited_exp"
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
    "id": "SY-03",
    "stationNumber": "SY03",
    "lineId": "sanyo_main",
    "number": 3,
    "name": "東須磨",
    "nameKana": 'ひがしすま',
    "nameEn": 'Higashi-Suma',
    "lat": 34.655288,
    "lng": 135.127754,
    "transfers": [],
    "address": '兵庫県神戸市須磨区若木町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp', 'limited_exp'],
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
    "id": "SY-04",
    "stationNumber": "SY04",
    "lineId": "sanyo_main",
    "number": 4,
    "name": "月見山",
    "nameKana": 'つきみやま',
    "nameEn": 'Tsukimiyama',
    "lat": 34.649973,
    "lng": 135.121837,
    "transfers": [],
    "address": '兵庫県神戸市須磨区月見山町2丁目2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
      "limited_exp",
      "direct_limited_exp"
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
    "id": "SY-05",
    "stationNumber": "SY05",
    "lineId": "sanyo_main",
    "number": 5,
    "name": "須磨寺",
    "nameKana": 'すまでら',
    "nameEn": 'Sumadera',
    "lat": 34.646321,
    "lng": 135.116313,
    "transfers": [],
    "address": '兵庫県神戸市須磨区須磨寺町1丁目13-1',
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
    "id": "SY-06",
    "stationNumber": "SY06",
    "lineId": "sanyo_main",
    "number": 6,
    "name": "山陽須磨",
    "nameKana": 'さんようすま',
    "nameEn": 'Sanyo Suma',
    "lat": 34.643584,
    "lng": 135.112439,
    "transfers": [],
    "address": '兵庫県神戸市須磨区須磨浦通5丁目7-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
      "limited_exp",
      "direct_limited_exp"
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
    "id": "SY-07",
    "stationNumber": "SY07",
    "lineId": "sanyo_main",
    "number": 7,
    "name": "須磨浦公園",
    "nameKana": 'すまうらこうえん',
    "nameEn": 'Sumaura-kōen',
    "lat": 34.637973,
    "lng": 135.10026,
    "transfers": [],
    "address": '兵庫県神戸市須磨区一ノ谷町5丁目3-2',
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
    "id": "SY-08",
    "stationNumber": "SY08",
    "lineId": "sanyo_main",
    "number": 8,
    "name": "山陽塩屋",
    "nameKana": 'さんようしおや',
    "nameEn": 'Sanyo Shioya',
    "lat": 34.633648,
    "lng": 135.08246,
    "transfers": [],
    "address": '兵庫県神戸市垂水区塩屋町1丁目2-46',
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
    "id": "SY-09",
    "stationNumber": "SY09",
    "lineId": "sanyo_main",
    "number": 9,
    "name": "滝の茶屋",
    "nameKana": 'たきのちゃや',
    "nameEn": 'Takinochaya',
    "lat": 34.630999,
    "lng": 135.072445,
    "transfers": [],
    "address": '兵庫県神戸市垂水区城が山1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp', 'direct_limited_exp'],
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
    "id": "SY-10",
    "stationNumber": "SY10",
    "lineId": "sanyo_main",
    "number": 10,
    "name": "東垂水",
    "nameKana": 'ひがしたるみ',
    "nameEn": 'Higashi-Tarumi',
    "lat": 34.629274,
    "lng": 135.063645,
    "transfers": [],
    "address": '兵庫県神戸市垂水区平磯2丁目1-1',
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
    "id": "SY-11",
    "stationNumber": "SY11",
    "lineId": "sanyo_main",
    "number": 11,
    "name": "山陽垂水",
    "nameKana": 'さんようたるみ',
    "nameEn": 'Sanyo Tarumi',
    "lat": 34.629498,
    "lng": 135.053829,
    "transfers": [
      "JR神戸線"
    ],
    "address": '兵庫県神戸市垂水区神田町1-37',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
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
    "id": "SY-12",
    "stationNumber": "SY12",
    "lineId": "sanyo_main",
    "number": 12,
    "name": "霞ヶ丘",
    "nameKana": 'かすみがおか',
    "nameEn": 'Kasumigaoka',
    "lat": 34.630437,
    "lng": 135.042524,
    "transfers": [],
    "address": '兵庫県神戸市垂水区五色山5丁目4-7',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-13",
    "stationNumber": "SY13",
    "lineId": "sanyo_main",
    "number": 13,
    "name": "舞子公園",
    "nameKana": 'まいここうえん',
    "nameEn": 'Maiko-kōen',
    "lat": 34.634126,
    "lng": 135.034228,
    "transfers": [],
    "address": '兵庫県神戸市垂水区舞子台2丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp', 'direct_limited_exp'],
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
    "id": "SY-14",
    "stationNumber": "SY14",
    "lineId": "sanyo_main",
    "number": 14,
    "name": "西舞子",
    "nameKana": 'にしまいこ',
    "nameEn": 'Nishi-Maiko',
    "lat": 34.638836,
    "lng": 135.027846,
    "transfers": [],
    "address": '兵庫県神戸市垂水区西舞子2丁目6-1',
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
    "id": "SY-15",
    "stationNumber": "SY15",
    "lineId": "sanyo_main",
    "number": 15,
    "name": "大蔵谷",
    "nameKana": 'おおくらだに',
    "nameEn": 'Ōkuradani',
    "lat": 34.646632,
    "lng": 135.008099,
    "transfers": [],
    "address": '兵庫県明石市大蔵八幡町7-10',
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
    "id": "SY-16",
    "stationNumber": "SY16",
    "lineId": "sanyo_main",
    "number": 16,
    "name": "人丸前",
    "nameKana": 'ひとまるまえ',
    "nameEn": 'Hitomarumae',
    "lat": 34.647589,
    "lng": 135.002108,
    "transfers": [],
    "address": '兵庫県明石市大蔵天神町15',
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
    "id": "SY-17",
    "stationNumber": "SY17",
    "lineId": "sanyo_main",
    "number": 17,
    "name": "山陽明石",
    "nameKana": 'さんようあかし',
    "nameEn": 'Sanyo-Akashi',
    "lat": 34.648662,
    "lng": 134.99334,
    "transfers": [
      "JR神戸線"
    ],
    "address": '兵庫県明石市大明石町1丁目4-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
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
    "id": "SY-18",
    "stationNumber": "SY18",
    "lineId": "sanyo_main",
    "number": 18,
    "name": "西新町",
    "nameKana": 'にししんまち',
    "nameEn": 'Nishi-Shimmachi',
    "lat": 34.649612,
    "lng": 134.98079,
    "transfers": [],
    "address": '兵庫県明石市西新町3丁目16-2',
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
    "id": "SY-19",
    "stationNumber": "SY19",
    "lineId": "sanyo_main",
    "number": 19,
    "name": "林崎松江海岸",
    "nameKana": 'はやしさきまつえかいがん',
    "nameEn": 'Hayashizaki-Matsuekaigan',
    "lat": 34.652203,
    "lng": 134.965249,
    "transfers": [],
    "address": '兵庫県明石市南貴崎町4-1',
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
    "id": "SY-20",
    "stationNumber": "SY20",
    "lineId": "sanyo_main",
    "number": 20,
    "name": "藤江",
    "nameKana": 'ふじえ',
    "nameEn": 'Fujie',
    "lat": 34.66322,
    "lng": 134.947922,
    "transfers": [],
    "address": '兵庫県明石市藤江1701-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-21",
    "stationNumber": "SY21",
    "lineId": "sanyo_main",
    "number": 21,
    "name": "中八木",
    "nameKana": 'なかやぎ',
    "nameEn": 'Nakayagi',
    "lat": 34.670811,
    "lng": 134.936141,
    "transfers": [],
    "address": '兵庫県明石市大久保町八木110-2',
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
    "id": "SY-22",
    "stationNumber": "SY22",
    "lineId": "sanyo_main",
    "number": 22,
    "name": "江井ヶ島",
    "nameKana": 'えいがしま',
    "nameEn": 'Eigashima',
    "lat": 34.679139,
    "lng": 134.919714,
    "transfers": [],
    "address": '兵庫県明石市大久保町江井島837',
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
    "id": "SY-23",
    "stationNumber": "SY23",
    "lineId": "sanyo_main",
    "number": 23,
    "name": "西江井ヶ島",
    "nameKana": 'にしえいがしま',
    "nameEn": 'Nishi-Eigashima',
    "lat": 34.685658,
    "lng": 134.908183,
    "transfers": [],
    "address": '兵庫県明石市大久保町西島800-1',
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
    "id": "SY-24",
    "stationNumber": "SY24",
    "lineId": "sanyo_main",
    "number": 24,
    "name": "山陽魚住",
    "nameKana": 'さんよううおずみ',
    "nameEn": 'Sanyo-Uozumi',
    "lat": 34.689129,
    "lng": 134.90213,
    "transfers": [],
    "address": '兵庫県明石市魚住町中尾976-3',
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
    "id": "SY-25",
    "stationNumber": "SY25",
    "lineId": "sanyo_main",
    "number": 25,
    "name": "東二見",
    "nameKana": 'ひがしふたみ',
    "nameEn": 'Higashi-Futami',
    "lat": 34.700359,
    "lng": 134.88781,
    "transfers": [],
    "address": '兵庫県明石市二見町東二見417-9',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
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
    "id": "SY-26",
    "stationNumber": "SY26",
    "lineId": "sanyo_main",
    "number": 26,
    "name": "西二見",
    "nameKana": 'にしふたみ',
    "nameEn": 'Nishi-Futami',
    "lat": 34.707094,
    "lng": 134.877081,
    "transfers": [],
    "address": '兵庫県明石市二見町西二見駅前4丁目1481-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-27",
    "stationNumber": "SY27",
    "lineId": "sanyo_main",
    "number": 27,
    "name": "播磨町",
    "nameKana": 'はりまちょう',
    "nameEn": 'Harimachō',
    "lat": 34.716502,
    "lng": 134.868214,
    "transfers": [],
    "address": '兵庫県加古郡播磨町南野添3丁目10-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-28",
    "stationNumber": "SY28",
    "lineId": "sanyo_main",
    "number": 28,
    "name": "別府",
    "nameKana": 'べふ',
    "nameEn": 'Befu',
    "lat": 34.730262,
    "lng": 134.850685,
    "transfers": [],
    "address": '兵庫県加古川市別府町朝日町10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
      "limited_exp",
      "direct_limited_exp"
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
    "id": "SY-29",
    "stationNumber": "SY29",
    "lineId": "sanyo_main",
    "number": 29,
    "name": "浜の宮",
    "nameKana": 'はまのみや',
    "nameEn": 'Hamanomiya',
    "lat": 34.740901,
    "lng": 134.833833,
    "transfers": [],
    "address": '兵庫県加古川市尾上町口里789',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-30",
    "stationNumber": "SY30",
    "lineId": "sanyo_main",
    "number": 30,
    "name": "尾上の松",
    "nameKana": 'おのえのまつ',
    "nameEn": 'Onoenomatsu',
    "lat": 34.74861,
    "lng": 134.820944,
    "transfers": [],
    "address": '兵庫県加古川市尾上町今福283-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-31",
    "stationNumber": "SY31",
    "lineId": "sanyo_main",
    "number": 31,
    "name": "高砂",
    "nameKana": 'たかさご',
    "nameEn": 'Takasago',
    "lat": 34.752015,
    "lng": 134.802349,
    "transfers": [],
    "address": '兵庫県高砂市高砂町浜田町2丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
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
    "id": "SY-32",
    "stationNumber": "SY32",
    "lineId": "sanyo_main",
    "number": 32,
    "name": "荒井",
    "nameKana": 'あらい',
    "nameEn": 'Arai',
    "lat": 34.757827,
    "lng": 134.793578,
    "transfers": [],
    "address": '兵庫県高砂市荒井町扇町20-22',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp', 'direct_limited_exp'],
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
    "id": "SY-33",
    "stationNumber": "SY33",
    "lineId": "sanyo_main",
    "number": 33,
    "name": "伊保",
    "nameKana": 'いほ',
    "nameEn": 'Iho',
    "lat": 34.767101,
    "lng": 134.786968,
    "transfers": [],
    "address": '兵庫県高砂市伊保港町2丁目2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-34",
    "stationNumber": "SY34",
    "lineId": "sanyo_main",
    "number": 34,
    "name": "山陽曽根",
    "nameKana": 'さんようそね',
    "nameEn": 'Sanyo-Sone',
    "lat": 34.775431,
    "lng": 134.773139,
    "transfers": [],
    "address": '兵庫県高砂市曽根町2508-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-35",
    "stationNumber": "SY35",
    "lineId": "sanyo_main",
    "number": 35,
    "name": "大塩",
    "nameKana": 'おおしお',
    "nameEn": 'Ōshio',
    "lat": 34.779315,
    "lng": 134.757567,
    "transfers": [],
    "address": '兵庫県姫路市大塩町宮前2088-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
      "limited_exp",
      "direct_limited_exp"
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
    "id": "SY-36",
    "stationNumber": "SY36",
    "lineId": "sanyo_main",
    "number": 36,
    "name": "的形",
    "nameKana": 'まとがた',
    "nameEn": 'Matogata',
    "lat": 34.779998,
    "lng": 134.7419,
    "transfers": [],
    "address": '兵庫県姫路市的形町的形1754-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-37",
    "stationNumber": "SY37",
    "lineId": "sanyo_main",
    "number": 37,
    "name": "八家",
    "nameKana": 'やか',
    "nameEn": 'Yaka',
    "lat": 34.784016,
    "lng": 134.722507,
    "transfers": [],
    "address": '兵庫県姫路市八家1276-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-38",
    "stationNumber": "SY38",
    "lineId": "sanyo_main",
    "number": 38,
    "name": "白浜の宮",
    "nameKana": 'しらはまのみや',
    "nameEn": 'Shirahamanomiya',
    "lat": 34.786828,
    "lng": 134.7072,
    "transfers": [],
    "address": '兵庫県姫路市白浜町甲333',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp', 'direct_limited_exp'],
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
    "id": "SY-39",
    "stationNumber": "SY39",
    "lineId": "sanyo_main",
    "number": 39,
    "name": "妻鹿",
    "nameKana": 'めが',
    "nameEn": 'Mega',
    "lat": 34.792193,
    "lng": 134.69331,
    "transfers": [],
    "address": '兵庫県姫路市飾磨区妻鹿22-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-40",
    "stationNumber": "SY40",
    "lineId": "sanyo_main",
    "number": 40,
    "name": "飾磨",
    "nameKana": 'しかま',
    "nameEn": 'Shikama',
    "lat": 34.799671,
    "lng": 134.675343,
    "transfers": [
      "山陽電鉄網干線"
    ],
    "address": '兵庫県姫路市飾磨区清水40',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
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
    "id": "SY-41",
    "stationNumber": "SY41",
    "lineId": "sanyo_main",
    "number": 41,
    "name": "亀山",
    "nameKana": 'かめやま',
    "nameEn": 'Kameyama',
    "lat": 34.810669,
    "lng": 134.676645,
    "transfers": [],
    "address": '兵庫県姫路市亀山208-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-42",
    "stationNumber": "SY42",
    "lineId": "sanyo_main",
    "number": 42,
    "name": "手柄",
    "nameKana": 'てがら',
    "nameEn": 'Tegara',
    "lat": 34.819867,
    "lng": 134.681265,
    "transfers": [],
    "address": '兵庫県姫路市東延末5丁目62',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 's_limited_exp'],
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
    "id": "SY-43",
    "stationNumber": "SY43",
    "lineId": "sanyo_main",
    "number": 43,
    "name": "山陽姫路",
    "nameKana": 'さんようひめじ',
    "nameEn": 'Sanyo Himeji',
    "lat": 34.828879,
    "lng": 134.689385,
    "transfers": [
      "JR山陽新幹線",
      "JR神戸線",
      "JR山陽本線（姫路～上郡）",
      "JR播但線",
      "JR姫新線"
    ],
    "address": '兵庫県姫路市南町1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "s_limited_exp",
      "limited_exp",
      "direct_limited_exp"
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
