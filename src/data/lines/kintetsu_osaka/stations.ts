import type { Station } from '../../../types';

export const KINTETSU_OSAKA_STATIONS: Station[] = [
  {
    "id": "KDO-01",
    "stationNumber": "D03",
    "lineId": "kintetsu_osaka",
    "number": 1,
    "name": "大阪上本町",
    "nameKana": 'おおさかうえほんまち',
    "nameEn": 'Ōsaka Uehommachi',
    "lat": 34.665565,
    "lng": 135.520288,
    "transfers": [
      "近鉄難波線",
      "Osaka Metro谷町線",
      "Osaka Metro千日前線"
    ],
    "address": '大阪府大阪市天王寺区上本町6丁目1-55',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_semi_exp",
      "semi_exp",
      "section_exp",
      "express",
      "rapid_exp",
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
    "id": "KDO-02",
    "stationNumber": "D04",
    "lineId": "kintetsu_osaka",
    "number": 2,
    "name": "鶴橋",
    "nameKana": 'つるはし',
    "nameEn": 'Tsuruhashi',
    "lat": 34.665355,
    "lng": 135.52942,
    "transfers": [
      "JR大阪環状線",
      "Osaka Metro千日前線"
    ],
    "address": '大阪府大阪市天王寺区舟橋町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_semi_exp",
      "semi_exp",
      "section_exp",
      "express",
      "rapid_exp",
      "limited_exp"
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
    "id": "KDO-03",
    "stationNumber": "D05",
    "lineId": "kintetsu_osaka",
    "number": 3,
    "name": "今里",
    "nameKana": 'いまざと',
    "nameEn": 'Imazato',
    "lat": 34.664799,
    "lng": 135.54977,
    "transfers": [],
    "address": '大阪府大阪市東成区大今里',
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
    "id": "KDO-04",
    "stationNumber": "D06",
    "lineId": "kintetsu_osaka",
    "number": 4,
    "name": "布施",
    "nameKana": 'ふせ',
    "nameEn": 'Fuse',
    "lat": 34.664225,
    "lng": 135.563588,
    "transfers": [
      "近鉄奈良線"
    ],
    "address": '大阪府東大阪市長堂1丁目1-18',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express', 'limited_exp'],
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
    "id": "KDO-05",
    "stationNumber": "D07",
    "lineId": "kintetsu_osaka",
    "number": 5,
    "name": "俊徳道",
    "nameKana": 'しゅんとくみち',
    "nameEn": 'Shuntokumichi',
    "lat": 34.658298,
    "lng": 135.571821,
    "transfers": [],
    "address": '大阪府東大阪市荒川2丁目70',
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
    "id": "KDO-06",
    "stationNumber": "D08",
    "lineId": "kintetsu_osaka",
    "number": 6,
    "name": "長瀬",
    "nameKana": 'ながせ',
    "nameEn": 'Nagase',
    "lat": 34.649505,
    "lng": 135.577891,
    "transfers": [],
    "address": '大阪府東大阪市菱屋西1丁目24-26',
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
    "id": "KDO-07",
    "stationNumber": "D09",
    "lineId": "kintetsu_osaka",
    "number": 7,
    "name": "弥刀",
    "nameKana": 'みと',
    "nameEn": 'Mito',
    "lat": 34.641244,
    "lng": 135.583457,
    "transfers": [],
    "address": '大阪府東大阪市友井3丁目1-22',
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
    "id": "KDO-08",
    "stationNumber": "D10",
    "lineId": "kintetsu_osaka",
    "number": 8,
    "name": "久宝寺口",
    "nameKana": 'きゅうほうじぐち',
    "nameEn": 'Kyūhōjiguchi',
    "lat": 34.634609,
    "lng": 135.590601,
    "transfers": [],
    "address": '大阪府八尾市佐堂町3丁目1-7',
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
    "id": "KDO-09",
    "stationNumber": "D11",
    "lineId": "kintetsu_osaka",
    "number": 9,
    "name": "近鉄八尾",
    "nameKana": 'きんてつやお',
    "nameEn": 'Kintetsu-Yao',
    "lat": 34.629874,
    "lng": 135.603298,
    "transfers": [],
    "address": '大阪府八尾市北本町2丁目153-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp'],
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
    "id": "KDO-10",
    "stationNumber": "D12",
    "lineId": "kintetsu_osaka",
    "number": 10,
    "name": "河内山本",
    "nameKana": 'かわちやまもと',
    "nameEn": 'Kawachi-Yamamoto',
    "lat": 34.627957,
    "lng": 135.619335,
    "transfers": [
      "近鉄信貴線"
    ],
    "address": '大阪府八尾市山本町1丁目1-17',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp'],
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
    "id": "KDO-11",
    "stationNumber": "D13",
    "lineId": "kintetsu_osaka",
    "number": 11,
    "name": "高安",
    "nameKana": 'たかやす',
    "nameEn": 'Takayau',
    "lat": 34.619063,
    "lng": 135.624492,
    "transfers": [],
    "address": '大阪府八尾市山本高安町1丁目1-46',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp'],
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
    "id": "KDO-12",
    "stationNumber": "D14",
    "lineId": "kintetsu_osaka",
    "number": 12,
    "name": "恩智",
    "nameKana": 'おんぢ',
    "nameEn": 'Onji',
    "lat": 34.609771,
    "lng": 135.626243,
    "transfers": [],
    "address": '大阪府八尾市恩智中町1丁目103',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp'],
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
    "id": "KDO-13",
    "stationNumber": "D15",
    "lineId": "kintetsu_osaka",
    "number": 13,
    "name": "法善寺",
    "nameKana": 'ほうぜんじ',
    "nameEn": 'Hōzenji',
    "lat": 34.594702,
    "lng": 135.626375,
    "transfers": [],
    "address": '大阪府柏原市法善寺4丁目1-22',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp'],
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
    "id": "KDO-14",
    "stationNumber": "D16",
    "lineId": "kintetsu_osaka",
    "number": 14,
    "name": "堅下",
    "nameKana": 'かたしも',
    "nameEn": 'Katashimo',
    "lat": 34.589038,
    "lng": 135.627221,
    "transfers": [],
    "address": '大阪府柏原市大県2丁目5-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp'],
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
    "id": "KDO-15",
    "stationNumber": "D17",
    "lineId": "kintetsu_osaka",
    "number": 15,
    "name": "安堂",
    "nameKana": 'あんどう',
    "nameEn": 'Andō',
    "lat": 34.580107,
    "lng": 135.629166,
    "transfers": [],
    "address": '大阪府柏原市安堂町2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp'],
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
    "id": "KDO-16",
    "stationNumber": "D18",
    "lineId": "kintetsu_osaka",
    "number": 16,
    "name": "河内国分",
    "nameKana": 'かわちこくぶ',
    "nameEn": 'Kawachi-Kokubu',
    "lat": 34.566966,
    "lng": 135.635572,
    "transfers": [],
    "address": '大阪府柏原市国分本町1丁目2-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express'],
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
    "id": "KDO-17",
    "stationNumber": "D19",
    "lineId": "kintetsu_osaka",
    "number": 17,
    "name": "大阪教育大前",
    "nameKana": 'おおさかきょういくだいまえ',
    "nameEn": 'Ōsakakyōikudai-mae',
    "lat": 34.555462,
    "lng": 135.64494,
    "transfers": [],
    "address": '大阪府柏原市旭ケ丘4丁目4555-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-18",
    "stationNumber": "D20",
    "lineId": "kintetsu_osaka",
    "number": 18,
    "name": "関屋",
    "nameKana": 'せきや',
    "nameEn": 'Sekiya',
    "lat": 34.55365,
    "lng": 135.667642,
    "transfers": [],
    "address": '奈良県香芝市関屋1578-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-19",
    "stationNumber": "D21",
    "lineId": "kintetsu_osaka",
    "number": 19,
    "name": "二上",
    "nameKana": 'にじょう',
    "nameEn": 'Nijō',
    "lat": 34.546516,
    "lng": 135.68819,
    "transfers": [],
    "address": '奈良県香芝市穴虫2023',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-20",
    "stationNumber": "D22",
    "lineId": "kintetsu_osaka",
    "number": 20,
    "name": "近鉄下田",
    "nameKana": 'きんてつしもだ',
    "nameEn": 'Kintetsu-Shimoda',
    "lat": 34.541479,
    "lng": 135.704091,
    "transfers": [],
    "address": '奈良県香芝市下田西1丁目7-14',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-21",
    "stationNumber": "D23",
    "lineId": "kintetsu_osaka",
    "number": 21,
    "name": "五位堂",
    "nameKana": 'ごいどう',
    "nameEn": 'Goidō',
    "lat": 34.534821,
    "lng": 135.718071,
    "transfers": [],
    "address": '奈良県香芝市瓦口268',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_semi_exp",
      "semi_exp",
      "section_exp",
      "express",
      "rapid_exp",
      "limited_exp"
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
    "id": "KDO-22",
    "stationNumber": "D24",
    "lineId": "kintetsu_osaka",
    "number": 22,
    "name": "築山",
    "nameKana": 'つきやま',
    "nameEn": 'Tsukiyama',
    "lat": 34.526204,
    "lng": 135.733092,
    "transfers": [],
    "address": '奈良県大和高田市築山467-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-23",
    "stationNumber": "D25",
    "lineId": "kintetsu_osaka",
    "number": 23,
    "name": "大和高田",
    "nameKana": 'やまとたかだ',
    "nameEn": 'Yamato-Takada',
    "lat": 34.519812,
    "lng": 135.742427,
    "transfers": [],
    "address": '奈良県大和高田市北本町14-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_semi_exp",
      "semi_exp",
      "section_exp",
      "express",
      "rapid_exp",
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
    "id": "KDO-24",
    "stationNumber": "D26",
    "lineId": "kintetsu_osaka",
    "number": 24,
    "name": "松塚",
    "nameKana": 'まつづか',
    "nameEn": 'Matsuzuka',
    "lat": 34.520564,
    "lng": 135.761552,
    "transfers": [],
    "address": '奈良県大和高田市松塚24-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-25",
    "stationNumber": "D27",
    "lineId": "kintetsu_osaka",
    "number": 25,
    "name": "真菅",
    "nameKana": 'ますが',
    "nameEn": 'Masuga',
    "lat": 34.519601,
    "lng": 135.772948,
    "transfers": [],
    "address": '奈良県橿原市曽我町1070',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-26",
    "stationNumber": "D39",
    "lineId": "kintetsu_osaka",
    "number": 26,
    "name": "大和八木",
    "nameKana": 'やまとやぎ',
    "nameEn": 'Yamato-Yagi',
    "lat": 34.513233,
    "lng": 135.791606,
    "transfers": [
      "近鉄橿原線"
    ],
    "address": '奈良県橿原市内膳町5丁目1-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_semi_exp",
      "semi_exp",
      "section_exp",
      "express",
      "rapid_exp",
      "limited_exp"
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
    "id": "KDO-27",
    "stationNumber": "D40",
    "lineId": "kintetsu_osaka",
    "number": 27,
    "name": "耳成",
    "nameKana": 'みみなし',
    "nameEn": 'Miminashi',
    "lat": 34.512385,
    "lng": 135.814754,
    "transfers": [],
    "address": '奈良県橿原市石原田町208-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-28",
    "stationNumber": "D41",
    "lineId": "kintetsu_osaka",
    "number": 28,
    "name": "大福",
    "nameKana": 'だいふく',
    "nameEn": 'Daifuku',
    "lat": 34.512901,
    "lng": 135.829906,
    "transfers": [],
    "address": '奈良県桜井市大福3丁目241-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KDO-29",
    "stationNumber": "D42",
    "lineId": "kintetsu_osaka",
    "number": 29,
    "name": "桜井",
    "nameKana": 'さくらい',
    "nameEn": 'Sakurai',
    "lat": 34.513472,
    "lng": 135.846586,
    "transfers": [
      "JR万葉まほろば線"
    ],
    "address": '奈良県桜井市大字谷',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "KDO-30",
    "stationNumber": "D43",
    "lineId": "kintetsu_osaka",
    "number": 30,
    "name": "大和朝倉",
    "nameKana": 'やまとあさくら',
    "nameEn": 'Yamato-Asakura',
    "lat": 34.516089,
    "lng": 135.869095,
    "transfers": [],
    "address": '奈良県桜井市大字慈恩寺1029',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express'],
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
    "id": "KDO-31",
    "stationNumber": "D44",
    "lineId": "kintetsu_osaka",
    "number": 31,
    "name": "長谷寺",
    "nameKana": 'はせでら',
    "nameEn": 'Hasedera',
    "lat": 34.526691,
    "lng": 135.906096,
    "transfers": [],
    "address": '奈良県桜井市大字初瀬2499',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express'],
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
    "id": "KDO-32",
    "stationNumber": "D45",
    "lineId": "kintetsu_osaka",
    "number": 32,
    "name": "榛原",
    "nameKana": 'はいばら',
    "nameEn": 'Haibara',
    "lat": 34.529806,
    "lng": 135.954314,
    "transfers": [],
    "address": '奈良県宇陀市榛原萩原2426',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_semi_exp",
      "semi_exp",
      "section_exp",
      "express",
      "rapid_exp",
      "limited_exp"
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
    "id": "KDO-33",
    "stationNumber": "D46",
    "lineId": "kintetsu_osaka",
    "number": 33,
    "name": "室生口大野",
    "nameKana": 'むろうぐちおおの',
    "nameEn": 'Murōguchi-Ōno',
    "lat": 34.566172,
    "lng": 136.015346,
    "transfers": [],
    "address": '奈良県宇陀市室生大野1756',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "KDO-34",
    "stationNumber": "D47",
    "lineId": "kintetsu_osaka",
    "number": 34,
    "name": "三本松",
    "nameKana": 'さんぼんまつ',
    "nameEn": 'Sambommatsu',
    "lat": 34.578729,
    "lng": 136.03631,
    "transfers": [],
    "address": '奈良県宇陀市室生三本松2937',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express'],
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
    "id": "KDO-35",
    "stationNumber": "D48",
    "lineId": "kintetsu_osaka",
    "number": 35,
    "name": "赤目口",
    "nameKana": 'あかめぐち',
    "nameEn": 'Akameguchi',
    "lat": 34.599911,
    "lng": 136.074441,
    "transfers": [],
    "address": '三重県名張市赤目町丈六257-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "KDO-36",
    "stationNumber": "D49",
    "lineId": "kintetsu_osaka",
    "number": 36,
    "name": "名張",
    "nameKana": 'なばり',
    "nameEn": 'Nabari',
    "lat": 34.621794,
    "lng": 136.095672,
    "transfers": [],
    "address": '三重県名張市平尾2961',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "section_semi_exp",
      "semi_exp",
      "section_exp",
      "express",
      "rapid_exp",
      "limited_exp"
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
    "id": "KDO-37",
    "stationNumber": "D50",
    "lineId": "kintetsu_osaka",
    "number": 37,
    "name": "桔梗が丘",
    "nameKana": 'ききょうがおか',
    "nameEn": 'Kikyōgaoka',
    "lat": 34.641268,
    "lng": 136.112636,
    "transfers": [],
    "address": '三重県名張市桔梗が丘1番町1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KDO-38",
    "stationNumber": "D51",
    "lineId": "kintetsu_osaka",
    "number": 38,
    "name": "美旗",
    "nameKana": 'みはた',
    "nameEn": 'Mihata',
    "lat": 34.663434,
    "lng": 136.133332,
    "transfers": [],
    "address": '三重県名張市新田1891',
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
    "id": "KDO-39",
    "stationNumber": "D52",
    "lineId": "kintetsu_osaka",
    "number": 39,
    "name": "伊賀神戸",
    "nameKana": 'いがかんべ',
    "nameEn": 'Iga-Kambe',
    "lat": 34.673687,
    "lng": 136.152543,
    "transfers": [
      "伊賀鉄道伊賀線"
    ],
    "address": '三重県伊賀市比土2628-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KDO-40",
    "stationNumber": "D53",
    "lineId": "kintetsu_osaka",
    "number": 40,
    "name": "青山町",
    "nameKana": 'あおやまちょう',
    "nameEn": 'Aoyamachou',
    "lat": 34.673077,
    "lng": 136.177749,
    "transfers": [],
    "address": '三重県伊賀市阿保405',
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
    "id": "KDO-41",
    "stationNumber": "D54",
    "lineId": "kintetsu_osaka",
    "number": 41,
    "name": "伊賀上津",
    "nameKana": 'いがこうづ',
    "nameEn": 'Igakouzu',
    "lat": 34.682666,
    "lng": 136.204773,
    "transfers": [],
    "address": '三重県伊賀市伊勢路192',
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
    "id": "KDO-42",
    "stationNumber": "D55",
    "lineId": "kintetsu_osaka",
    "number": 42,
    "name": "西青山",
    "nameKana": 'にしあおやま',
    "nameEn": 'Nishi-Aoyama',
    "lat": 34.676448,
    "lng": 136.238027,
    "transfers": [],
    "address": '三重県伊賀市伊勢路字青山1353-4',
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
    "id": "KDO-43",
    "stationNumber": "D56",
    "lineId": "kintetsu_osaka",
    "number": 43,
    "name": "東青山",
    "nameKana": 'ひがしあおやま',
    "nameEn": 'Higashi-Aoyama',
    "lat": 34.67563,
    "lng": 136.321798,
    "transfers": [],
    "address": '三重県津市白山町上ノ村1074',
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
    "id": "KDO-44",
    "stationNumber": "D57",
    "lineId": "kintetsu_osaka",
    "number": 44,
    "name": "榊原温泉口",
    "nameKana": 'さかきばらおんせんぐち',
    "nameEn": 'Sakakibara-Onsenguchi',
    "lat": 34.674813,
    "lng": 136.34869,
    "transfers": [],
    "address": '三重県津市白山町佐田1526-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KDO-45",
    "stationNumber": "D58",
    "lineId": "kintetsu_osaka",
    "number": 45,
    "name": "大三",
    "nameKana": 'おおみつ',
    "nameEn": 'Omitsu',
    "lat": 34.664135,
    "lng": 136.368784,
    "transfers": [],
    "address": '三重県津市白山町二本木815-1',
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
    "id": "KDO-46",
    "stationNumber": "D59",
    "lineId": "kintetsu_osaka",
    "number": 46,
    "name": "伊勢石橋",
    "nameKana": 'いせいしばし',
    "nameEn": 'Ise-Ishibashi',
    "lat": 34.656867,
    "lng": 136.408394,
    "transfers": [],
    "address": '三重県津市一志町大仰522-1',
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
    "id": "KDO-47",
    "stationNumber": "D60",
    "lineId": "kintetsu_osaka",
    "number": 47,
    "name": "川合高岡",
    "nameKana": 'かわいたかおか',
    "nameEn": 'Kawaitakaoka',
    "lat": 34.656586,
    "lng": 136.436428,
    "transfers": [],
    "address": '三重県津市一志町田尻98-3',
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
    "id": "KDO-48",
    "stationNumber": "D61",
    "lineId": "kintetsu_osaka",
    "number": 48,
    "name": "伊勢中川",
    "nameKana": 'いせなかがわ',
    "nameEn": 'Ise-Nakagawa',
    "lat": 34.635257,
    "lng": 136.478023,
    "transfers": [
      "近鉄名古屋線",
      "近鉄山田線"
    ],
    "address": '三重県松阪市嬉野中川新町1丁目93',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
