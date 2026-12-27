import type { Station } from '../../../types';

export const KINTETSU_KYOTO_STATIONS: Station[] = [
  {
    "id": "KBK-01",
    "stationNumber": "B01",
    "lineId": "kintetsu_kyoto",
    "number": 1,
    "name": "京都",
    "nameKana": 'きょうと',
    "nameEn": 'Kyoto',
    "lat": 34.984779,
    "lng": 135.757663,
    "transfers": [
      "JR東海道新幹線",
      "JR琵琶湖線",
      "JR京都線",
      "JR奈良線",
      "JR嵯峨野線",
      "京都市営地下鉄烏丸線"
    ],
    "address": '京都府京都市下京区東塩小路釜殿町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'limited_exp'],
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
    "id": "KBK-02",
    "stationNumber": "B02",
    "lineId": "kintetsu_kyoto",
    "number": 2,
    "name": "東寺",
    "nameKana": 'とうじ',
    "nameEn": 'Toji',
    "lat": 34.979829,
    "lng": 135.752602,
    "transfers": [],
    "address": '京都府京都市南区西九条蔵王町39',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KBK-03",
    "stationNumber": "B03",
    "lineId": "kintetsu_kyoto",
    "number": 3,
    "name": "十条",
    "nameKana": 'じゅうじょう',
    "nameEn": 'Jujo',
    "lat": 34.973729,
    "lng": 135.752384,
    "transfers": [],
    "address": '京都府京都市南区東九条南石田町',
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
    "id": "KBK-04",
    "stationNumber": "B04",
    "lineId": "kintetsu_kyoto",
    "number": 4,
    "name": "上鳥羽口",
    "nameKana": 'かみとばぐち',
    "nameEn": 'Kamitobaguchi',
    "lat": 34.965518,
    "lng": 135.752492,
    "transfers": [],
    "address": '京都府京都市伏見区竹田向代町川町110',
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
    "id": "KBK-05",
    "stationNumber": "B05",
    "lineId": "kintetsu_kyoto",
    "number": 5,
    "name": "竹田",
    "nameKana": 'たけだ',
    "nameEn": 'Takeda',
    "lat": 34.956326,
    "lng": 135.756319,
    "transfers": [
      "京都市営地下鉄烏丸線"
    ],
    "address": '京都府京都市伏見区竹田桶ノ井町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KBK-06",
    "stationNumber": "B06",
    "lineId": "kintetsu_kyoto",
    "number": 6,
    "name": "伏見",
    "nameKana": 'ふしみ',
    "nameEn": 'Fushimi',
    "lat": 34.946029,
    "lng": 135.761445,
    "transfers": [],
    "address": '京都府京都市伏見区深草柴田屋敷町79',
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
    "id": "KBK-07",
    "stationNumber": "B07",
    "lineId": "kintetsu_kyoto",
    "number": 7,
    "name": "近鉄丹波橋",
    "nameKana": 'きんてつたんばばし',
    "nameEn": 'Kintetsu-Tambabashi',
    "lat": 34.938475,
    "lng": 135.766397,
    "transfers": [
      "京阪本線"
    ],
    "address": '京都府京都市伏見区桃山筒井伊賀東町45',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'limited_exp'],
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
    "id": "KBK-08",
    "stationNumber": "B08",
    "lineId": "kintetsu_kyoto",
    "number": 8,
    "name": "桃山御陵前",
    "nameKana": 'ももやまごりょうまえ',
    "nameEn": 'Momoyamagoryōmae',
    "lat": 34.933449,
    "lng": 135.765517,
    "transfers": [],
    "address": '京都府京都市伏見区観音寺町29',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KBK-09",
    "stationNumber": "B09",
    "lineId": "kintetsu_kyoto",
    "number": 9,
    "name": "向島",
    "nameKana": 'むかいじま',
    "nameEn": 'Mukaijima',
    "lat": 34.914988,
    "lng": 135.769496,
    "transfers": [],
    "address": '京都府京都市伏見区向島東定請11',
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
    "id": "KBK-10",
    "stationNumber": "B10",
    "lineId": "kintetsu_kyoto",
    "number": 10,
    "name": "小倉",
    "nameKana": 'おぐら',
    "nameEn": 'Ogura',
    "lat": 34.892809,
    "lng": 135.7818,
    "transfers": [],
    "address": '京都府宇治市小倉町神楽田35-4',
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
    "id": "KBK-11",
    "stationNumber": "B11",
    "lineId": "kintetsu_kyoto",
    "number": 11,
    "name": "伊勢田",
    "nameKana": 'いせだ',
    "nameEn": 'Iseda',
    "lat": 34.881857,
    "lng": 135.778912,
    "transfers": [],
    "address": '京都府宇治市伊勢田町中山25',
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
    "id": "KBK-12",
    "stationNumber": "B12",
    "lineId": "kintetsu_kyoto",
    "number": 12,
    "name": "大久保",
    "nameKana": 'おおくぼ',
    "nameEn": 'Ōkubo',
    "lat": 34.874662,
    "lng": 135.777012,
    "transfers": [],
    "address": '京都府宇治市広野町西裏81-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KBK-13",
    "stationNumber": "B13",
    "lineId": "kintetsu_kyoto",
    "number": 13,
    "name": "久津川",
    "nameKana": 'くつかわ',
    "nameEn": 'Kutsukawa',
    "lat": 34.864845,
    "lng": 135.774763,
    "transfers": [],
    "address": '京都府城陽市平川東垣外1-4',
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
    "id": "KBK-14",
    "stationNumber": "B14",
    "lineId": "kintetsu_kyoto",
    "number": 14,
    "name": "寺田",
    "nameKana": 'てらだ',
    "nameEn": 'Terada',
    "lat": 34.853223,
    "lng": 135.772063,
    "transfers": [],
    "address": '京都府城陽市寺田樋尻41-3',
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
    "id": "KBK-15",
    "stationNumber": "B15",
    "lineId": "kintetsu_kyoto",
    "number": 15,
    "name": "富野荘",
    "nameKana": 'とのしょう',
    "nameEn": 'Tonoshō',
    "lat": 34.840199,
    "lng": 135.772892,
    "transfers": [],
    "address": '京都府城陽市枇杷庄鹿背田58',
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
    "id": "KBK-16",
    "stationNumber": "B16",
    "lineId": "kintetsu_kyoto",
    "number": 16,
    "name": "新田辺",
    "nameKana": 'しんたなべ',
    "nameEn": 'Shin-Tanabe',
    "lat": 34.820903,
    "lng": 135.772899,
    "transfers": [],
    "address": '京都府京田辺市河原食田2-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KBK-17",
    "stationNumber": "B17",
    "lineId": "kintetsu_kyoto",
    "number": 17,
    "name": "興戸",
    "nameKana": 'こうど',
    "nameEn": 'Kōdo',
    "lat": 34.80855,
    "lng": 135.778485,
    "transfers": [],
    "address": '京都府京田辺市興戸北落延6-1',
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
    "id": "KBK-18",
    "stationNumber": "B18",
    "lineId": "kintetsu_kyoto",
    "number": 18,
    "name": "三山木",
    "nameKana": 'みやまき',
    "nameEn": 'Miyamaki',
    "lat": 34.798209,
    "lng": 135.78606,
    "transfers": [],
    "address": '京都府京田辺市三山木中央1丁目7',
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
    "id": "KBK-19",
    "stationNumber": "B19",
    "lineId": "kintetsu_kyoto",
    "number": 19,
    "name": "近鉄宮津",
    "nameKana": 'きんてつみやづ',
    "nameEn": 'Kintetsu Miyazu',
    "lat": 34.791594,
    "lng": 135.787349,
    "transfers": [],
    "address": '京都府京田辺市宮津灰崎3-1',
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
    "id": "KBK-20",
    "stationNumber": "B20",
    "lineId": "kintetsu_kyoto",
    "number": 20,
    "name": "狛田",
    "nameKana": 'こまだ',
    "nameEn": 'Komada',
    "lat": 34.780301,
    "lng": 135.789516,
    "transfers": [],
    "address": '京都府相楽郡精華町狛田1丁目11-4',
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
    "id": "KBK-21",
    "stationNumber": "B21",
    "lineId": "kintetsu_kyoto",
    "number": 21,
    "name": "新祝園",
    "nameKana": 'しんほうその',
    "nameEn": 'Shin-Hōsono',
    "lat": 34.760288,
    "lng": 135.792728,
    "transfers": [
      "JR学研都市線"
    ],
    "address": '京都府相楽郡精華町大字祝園小字長塚13-1',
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
    "id": "KBK-22",
    "stationNumber": "B22",
    "lineId": "kintetsu_kyoto",
    "number": 22,
    "name": "木津川台",
    "nameKana": 'きづがわだい',
    "nameEn": 'Kizugawadai',
    "lat": 34.746711,
    "lng": 135.796018,
    "transfers": [],
    "address": '京都府木津川市吐師高樋10-2',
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
    "id": "KBK-23",
    "stationNumber": "B23",
    "lineId": "kintetsu_kyoto",
    "number": 23,
    "name": "山田川",
    "nameKana": 'やまだがわ',
    "nameEn": 'Yamadagawa',
    "lat": 34.737365,
    "lng": 135.793747,
    "transfers": [],
    "address": '京都府相楽郡精華町大字山田小字下川原3-2',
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
    "id": "KBK-24",
    "stationNumber": "B24",
    "lineId": "kintetsu_kyoto",
    "number": 24,
    "name": "高の原",
    "nameKana": 'たかのはら',
    "nameEn": 'Takanohara',
    "lat": 34.723762,
    "lng": 135.79172,
    "transfers": [],
    "address": '奈良県奈良市朱雀3丁目12-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "KBK-25",
    "stationNumber": "B25",
    "lineId": "kintetsu_kyoto",
    "number": 25,
    "name": "平城",
    "nameKana": 'へいじょう',
    "nameEn": 'Heijo',
    "lat": 34.701671,
    "lng": 135.78497,
    "transfers": [],
    "address": '奈良県奈良市山陵町269-12',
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
    "id": "KBK-26",
    "stationNumber": "B26",
    "lineId": "kintetsu_kyoto",
    "number": 26,
    "name": "大和西大寺",
    "nameKana": 'やまとさいだいじ',
    "nameEn": 'Yamato-Saidaiji',
    "lat": 34.693843,
    "lng": 135.782722,
    "transfers": [
      "近鉄奈良線",
      "近鉄橿原線"
    ],
    "address": '奈良県奈良市西大寺国見町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
