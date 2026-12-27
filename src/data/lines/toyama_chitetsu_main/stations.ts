import type { Station } from '../../../types';

export const TOYAMA_CHITETSU_MAIN_STATIONS: Station[] = [
  {
    "id": "TCM-01",
    "lineId": "toyama_chitetsu_main",
    "number": 1,
    "name": "電鉄富山",
    "nameKana": 'でんてつとやま',
    "nameEn": 'Dentetsu-Toyama',
    "lat": 36.700401,
    "lng": 137.214904,
    "transfers": [
      "JR北陸新幹線",
      "あいの風とやま鉄道線",
      "富山地方鉄道富山軌道線",
      "富山地方鉄道富山港線"
    ],
    "address": '富山県富山市明輪町1-225',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TCM-02",
    "lineId": "toyama_chitetsu_main",
    "number": 2,
    "name": "稲荷町",
    "nameKana": 'いなりまち',
    "nameEn": 'Inari-machi',
    "lat": 36.696922,
    "lng": 137.231554,
    "transfers": [
      "富山地方鉄道不二越・上滝線"
    ],
    "address": '富山県富山市稲荷町4丁目1-73',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "TCM-03",
    "lineId": "toyama_chitetsu_main",
    "number": 3,
    "name": "新庄田中",
    "nameKana": 'しんじょうたなか',
    "nameEn": 'Shinjo-Tanaka',
    "lat": 36.697958,
    "lng": 137.241196,
    "transfers": [],
    "address": '富山県富山市田中町3丁目96-3',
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
    "id": "TCM-04",
    "lineId": "toyama_chitetsu_main",
    "number": 4,
    "name": "東新庄",
    "nameKana": 'ひがししんじょう',
    "nameEn": 'Higashi-Shinjo',
    "lat": 36.698739,
    "lng": 137.253305,
    "transfers": [],
    "address": '富山県富山市新庄町1丁目25-6',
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
    "id": "TCM-05",
    "lineId": "toyama_chitetsu_main",
    "number": 5,
    "name": "越中荏原",
    "nameKana": 'えっちゅうえばら',
    "nameEn": 'Etchu-Ebara',
    "lat": 36.699184,
    "lng": 137.266506,
    "transfers": [],
    "address": '富山県富山市向新庄町2丁目13-7',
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
    "id": "TCM-06",
    "lineId": "toyama_chitetsu_main",
    "number": 6,
    "name": "越中三郷",
    "nameKana": 'えっちゅうさんごう',
    "nameEn": 'Etchu-Sango',
    "lat": 36.703345,
    "lng": 137.290785,
    "transfers": [],
    "address": '富山県富山市水橋開発460-1',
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
    "id": "TCM-07",
    "lineId": "toyama_chitetsu_main",
    "number": 7,
    "name": "越中舟橋",
    "nameKana": 'えっちゅうふなはし',
    "nameEn": 'Etchu-Funahashi',
    "lat": 36.705587,
    "lng": 137.306507,
    "transfers": [],
    "address": '富山県中新川郡舟橋村竹内602',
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
    "id": "TCM-08",
    "lineId": "toyama_chitetsu_main",
    "number": 8,
    "name": "寺田",
    "nameKana": 'てらだ',
    "nameEn": 'Terada',
    "lat": 36.698939,
    "lng": 137.318766,
    "transfers": [
      "富山地方鉄道立山線"
    ],
    "address": '富山県中新川郡立山町浦田257',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TCM-09",
    "lineId": "toyama_chitetsu_main",
    "number": 9,
    "name": "越中泉",
    "nameKana": 'えっちゅういずみ',
    "nameEn": 'Etchu-Izumi',
    "lat": 36.699757,
    "lng": 137.326918,
    "transfers": [],
    "address": '富山県中新川郡立山町泉128-1',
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
    "id": "TCM-10",
    "lineId": "toyama_chitetsu_main",
    "number": 10,
    "name": "相ノ木",
    "nameKana": 'あいのき',
    "nameEn": 'Ainoki',
    "lat": 36.702007,
    "lng": 137.335938,
    "transfers": [],
    "address": '富山県中新川郡上市町正印新47',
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
    "id": "TCM-11",
    "lineId": "toyama_chitetsu_main",
    "number": 11,
    "name": "新相ノ木",
    "nameKana": 'しんあいのき',
    "nameEn": 'Shin-Ainoki',
    "lat": 36.703136,
    "lng": 137.342356,
    "transfers": [],
    "address": '富山県中新川郡上市町上経田4丁目106',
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
    "id": "TCM-12",
    "lineId": "toyama_chitetsu_main",
    "number": 12,
    "name": "上市",
    "nameKana": 'かみいち',
    "nameEn": 'Kamiichi',
    "lat": 36.704465,
    "lng": 137.35699,
    "transfers": [],
    "address": '富山県中新川郡上市町若杉4-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TCM-13",
    "lineId": "toyama_chitetsu_main",
    "number": 13,
    "name": "新宮川",
    "nameKana": 'しんみやかわ',
    "nameEn": 'Shin-Miyakawa',
    "lat": 36.717666,
    "lng": 137.351016,
    "transfers": [],
    "address": '富山県中新川郡上市町中江上32',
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
    "id": "TCM-14",
    "lineId": "toyama_chitetsu_main",
    "number": 14,
    "name": "中加積",
    "nameKana": 'なかかづみ',
    "nameEn": 'Nakakazumi',
    "lat": 36.735097,
    "lng": 137.350913,
    "transfers": [],
    "address": '富山県滑川市堀江938',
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
    "id": "TCM-15",
    "lineId": "toyama_chitetsu_main",
    "number": 15,
    "name": "西加積",
    "nameKana": 'にしかづみ',
    "nameEn": 'Nishi-Kazumi',
    "lat": 36.746665,
    "lng": 137.340047,
    "transfers": [],
    "address": '富山県滑川市下梅沢621',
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
    "id": "TCM-16",
    "lineId": "toyama_chitetsu_main",
    "number": 16,
    "name": "西滑川",
    "nameKana": 'にしなめりかわ',
    "nameEn": 'Nishi-Namerikawa',
    "lat": 36.755362,
    "lng": 137.334692,
    "transfers": [],
    "address": '富山県滑川市菰原294-2',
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
    "id": "TCM-17",
    "lineId": "toyama_chitetsu_main",
    "number": 17,
    "name": "中滑川",
    "nameKana": 'なかなめりかわ',
    "nameEn": 'Naka-Namerikawa',
    "lat": 36.761939,
    "lng": 137.339913,
    "transfers": [],
    "address": '富山県滑川市田中新町39',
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
    "id": "TCM-18",
    "lineId": "toyama_chitetsu_main",
    "number": 18,
    "name": "滑川",
    "nameKana": 'なめりかわ',
    "nameEn": 'Namerikawa',
    "lat": 36.769152,
    "lng": 137.348887,
    "transfers": [
      "あいの風とやま鉄道線"
    ],
    "address": '富山県滑川市辰野660-1',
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
    "id": "TCM-19",
    "lineId": "toyama_chitetsu_main",
    "number": 19,
    "name": "浜加積",
    "nameKana": 'はまかづみ',
    "nameEn": 'Hamakazumi',
    "lat": 36.777555,
    "lng": 137.361526,
    "transfers": [],
    "address": '富山県滑川市曲渕393-5',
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
    "id": "TCM-20",
    "lineId": "toyama_chitetsu_main",
    "number": 20,
    "name": "早月加積",
    "nameKana": 'はやつきかづみ',
    "nameEn": 'Hayatsukikazumi',
    "lat": 36.783882,
    "lng": 137.371719,
    "transfers": [],
    "address": '富山県滑川市追分3105',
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
    "id": "TCM-21",
    "lineId": "toyama_chitetsu_main",
    "number": 21,
    "name": "越中中村",
    "nameKana": 'えっちゅうなかむら',
    "nameEn": 'Etchu-Nakamura',
    "lat": 36.790576,
    "lng": 137.382434,
    "transfers": [],
    "address": '富山県滑川市中村206',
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
    "id": "TCM-22",
    "lineId": "toyama_chitetsu_main",
    "number": 22,
    "name": "西魚津",
    "nameKana": 'にしうおづ',
    "nameEn": 'Nishi-Uozu',
    "lat": 36.804096,
    "lng": 137.39483,
    "transfers": [],
    "address": '富山県魚津市住吉',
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
    "id": "TCM-23",
    "lineId": "toyama_chitetsu_main",
    "number": 23,
    "name": "電鉄魚津",
    "nameKana": 'でんてつうおづ',
    "nameEn": 'Dentetsu-Uozu',
    "lat": 36.815195,
    "lng": 137.400486,
    "transfers": [],
    "address": '富山県魚津市文化町10-3',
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
    "id": "TCM-24",
    "lineId": "toyama_chitetsu_main",
    "number": 24,
    "name": "新魚津",
    "nameKana": 'しんうおづ',
    "nameEn": 'Shin-Uozu',
    "lat": 36.826817,
    "lng": 137.405461,
    "transfers": [
      "あいの風とやま鉄道線"
    ],
    "address": '富山県魚津市釈迦堂430-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "TCM-25",
    "lineId": "toyama_chitetsu_main",
    "number": 25,
    "name": "経田",
    "nameKana": 'きょうでん',
    "nameEn": 'Kyoden',
    "lat": 36.849093,
    "lng": 137.416359,
    "transfers": [],
    "address": '富山県魚津市経田中町437-1',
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
    "id": "TCM-26",
    "lineId": "toyama_chitetsu_main",
    "number": 26,
    "name": "電鉄石田",
    "nameKana": 'でんてついしだ',
    "nameEn": 'Dentetsu-Ishida',
    "lat": 36.866189,
    "lng": 137.423281,
    "transfers": [],
    "address": '富山県黒部市岡',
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
    "id": "TCM-27",
    "lineId": "toyama_chitetsu_main",
    "number": 27,
    "name": "電鉄黒部",
    "nameKana": 'でんてつくろべ',
    "nameEn": 'Dentetsu-Kurobe',
    "lat": 36.874118,
    "lng": 137.443888,
    "transfers": [],
    "address": '富山県黒部市三日市821',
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
    "id": "TCM-28",
    "lineId": "toyama_chitetsu_main",
    "number": 28,
    "name": "舌山",
    "nameKana": 'したやま',
    "nameEn": 'Shitayama',
    "lat": 36.872202,
    "lng": 137.485582,
    "transfers": [],
    "address": '富山県黒部市舌山',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "limited_exp"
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
    "id": "TCM-29",
    "lineId": "toyama_chitetsu_main",
    "number": 29,
    "name": "新黒部",
    "nameKana": 'しんくろべ',
    "nameEn": 'Shin-Kurobe',
    "lat": 36.873141,
    "lng": 137.481067,
    "transfers": [
      "JR北陸新幹線"
    ],
    "address": '富山県黒部市若栗2787',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['limited_exp'],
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
    "id": "TCM-30",
    "lineId": "toyama_chitetsu_main",
    "number": 30,
    "name": "長屋",
    "nameKana": 'ながや',
    "nameEn": 'Nagaya',
    "lat": 36.8737,
    "lng": 137.470388,
    "transfers": [],
    "address": '富山県黒部市荻生',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "limited_exp"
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
    "id": "TCM-31",
    "lineId": "toyama_chitetsu_main",
    "number": 31,
    "name": "荻生",
    "nameKana": 'おぎゅう',
    "nameEn": 'Ogyu',
    "lat": 36.875063,
    "lng": 137.459436,
    "transfers": [],
    "address": '富山県黒部市荻生5375-2',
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
    "id": "TCM-32",
    "lineId": "toyama_chitetsu_main",
    "number": 32,
    "name": "若栗",
    "nameKana": 'わかぐり',
    "nameEn": 'Wakaguri',
    "lat": 36.871138,
    "lng": 137.492823,
    "transfers": [],
    "address": '富山県黒部市若栗1860',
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
    "id": "TCM-33",
    "lineId": "toyama_chitetsu_main",
    "number": 33,
    "name": "栃屋",
    "nameKana": 'とちや',
    "nameEn": 'Tochiya',
    "lat": 36.869863,
    "lng": 137.505681,
    "transfers": [],
    "address": '富山県黒部市宇奈月町栃屋953',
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
    "id": "TCM-34",
    "lineId": "toyama_chitetsu_main",
    "number": 34,
    "name": "浦山",
    "nameKana": 'うらやま',
    "nameEn": 'Urayama',
    "lat": 36.863589,
    "lng": 137.519188,
    "transfers": [],
    "address": '富山県黒部市宇奈月町浦山623-2',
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
    "id": "TCM-35",
    "lineId": "toyama_chitetsu_main",
    "number": 35,
    "name": "下立口",
    "nameKana": 'おりたてぐち',
    "nameEn": 'Oritateguchi',
    "lat": 36.859417,
    "lng": 137.533361,
    "transfers": [],
    "address": '富山県黒部市宇奈月町下立2654',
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
    "id": "TCM-36",
    "lineId": "toyama_chitetsu_main",
    "number": 36,
    "name": "下立",
    "nameKana": 'おりたて',
    "nameEn": 'Oritate',
    "lat": 36.857816,
    "lng": 137.541332,
    "transfers": [],
    "address": '富山県黒部市宇奈月町下立3195-2',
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
    "id": "TCM-37",
    "lineId": "toyama_chitetsu_main",
    "number": 37,
    "name": "愛本",
    "nameKana": 'あいもと',
    "nameEn": 'Aimoto',
    "lat": 36.855366,
    "lng": 137.553871,
    "transfers": [],
    "address": '富山県黒部市宇奈月町内山2826',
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
    "id": "TCM-38",
    "lineId": "toyama_chitetsu_main",
    "number": 38,
    "name": "内山",
    "nameKana": 'うちやま',
    "nameEn": 'Uchiyama',
    "lat": 36.846463,
    "lng": 137.556868,
    "transfers": [],
    "address": '富山県黒部市宇奈月町内山',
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
    "id": "TCM-39",
    "lineId": "toyama_chitetsu_main",
    "number": 39,
    "name": "音沢",
    "nameKana": 'おとざわ',
    "nameEn": 'Otozawa',
    "lat": 36.840389,
    "lng": 137.5599,
    "transfers": [],
    "address": '富山県黒部市宇奈月町内山',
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
    "id": "TCM-40",
    "lineId": "toyama_chitetsu_main",
    "number": 40,
    "name": "宇奈月温泉",
    "nameKana": 'うなづきおんせん',
    "nameEn": 'Unazukionsen',
    "lat": 36.81553,
    "lng": 137.584121,
    "transfers": [
      "黒部峡谷鉄道本線"
    ],
    "address": '富山県黒部市宇奈月温泉383-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
