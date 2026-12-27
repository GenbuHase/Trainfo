import type { Station } from '../../../types';

export const HANKYU_KYOTO_STATIONS: Station[] = [
  {
    "id": "HKK-01",
    "stationNumber": "HK-01",
    "lineId": "hankyu_kyoto",
    "number": 1,
    "name": "大阪梅田",
    "nameKana": 'おおさかうめだ',
    "nameEn": 'Osaka-Umeda',
    "lat": 34.705412,
    "lng": 135.498318,
    "transfers": [
      "阪急神戸本線",
      "阪急宝塚本線",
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
    "id": "HKK-02",
    "stationNumber": "HK-03",
    "lineId": "hankyu_kyoto",
    "number": 2,
    "name": "十三",
    "nameKana": 'じゅうそう',
    "nameEn": 'Juso',
    "lat": 34.720433,
    "lng": 135.482087,
    "transfers": [
      "阪急神戸本線",
      "阪急宝塚本線"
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
    "id": "HKK-03",
    "stationNumber": "HK-61",
    "lineId": "hankyu_kyoto",
    "number": 3,
    "name": "南方",
    "nameKana": 'みなみかた',
    "nameEn": 'Minamikata',
    "lat": 34.72565,
    "lng": 135.499707,
    "transfers": [],
    "address": '大阪府大阪市淀川区西中島3丁目17-3',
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
    "id": "HKK-04",
    "stationNumber": "HK-62",
    "lineId": "hankyu_kyoto",
    "number": 4,
    "name": "崇禅寺",
    "nameKana": 'そうぜんじ',
    "nameEn": 'Sozenji',
    "lat": 34.730974,
    "lng": 135.510179,
    "transfers": [],
    "address": '大阪府大阪市東淀川区柴島1丁目7-28',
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
    "id": "HKK-05",
    "stationNumber": "HK-63",
    "lineId": "hankyu_kyoto",
    "number": 5,
    "name": "淡路",
    "nameKana": 'あわじ',
    "nameEn": 'Awaji',
    "lat": 34.739263,
    "lng": 135.516875,
    "transfers": [
      "阪急千里線",
      "JRおおさか東線"
    ],
    "address": '大阪府大阪市東淀川区東淡路4丁目17-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'semi_limited_exp', 'limited_exp'],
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
    "id": "HKK-06",
    "stationNumber": "HK-64",
    "lineId": "hankyu_kyoto",
    "number": 6,
    "name": "上新庄",
    "nameKana": 'かみしんじょう',
    "nameEn": 'Kami-Shinjo',
    "lat": 34.750273,
    "lng": 135.533031,
    "transfers": [],
    "address": '大阪府大阪市東淀川区上新庄2-24-5',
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
    "id": "HKK-07",
    "stationNumber": "HK-65",
    "lineId": "hankyu_kyoto",
    "number": 7,
    "name": "相川",
    "nameKana": 'あいかわ',
    "nameEn": 'Aikawa',
    "lat": 34.757647,
    "lng": 135.533588,
    "transfers": [],
    "address": '大阪府大阪市東淀川区相川1丁目7-24',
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
    "id": "HKK-08",
    "stationNumber": "HK-66",
    "lineId": "hankyu_kyoto",
    "number": 8,
    "name": "正雀",
    "nameKana": 'しょうじゃく',
    "nameEn": 'Shojaku',
    "lat": 34.775614,
    "lng": 135.545746,
    "transfers": [],
    "address": '大阪府摂津市阪急正雀1-1',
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
    "id": "HKK-09",
    "stationNumber": "HK-67",
    "lineId": "hankyu_kyoto",
    "number": 9,
    "name": "摂津市",
    "nameKana": 'せっつし',
    "nameEn": 'Settsushi',
    "lat": 34.786762,
    "lng": 135.553916,
    "transfers": [],
    "address": '大阪府摂津市千里丘東4丁目1-1',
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
    "id": "HKK-10",
    "stationNumber": "HK-68",
    "lineId": "hankyu_kyoto",
    "number": 10,
    "name": "南茨木",
    "nameKana": 'みなみいばらき',
    "nameEn": 'Minami Ibaraki',
    "lat": 34.802346,
    "lng": 135.565198,
    "transfers": [
      "大阪モノレール本線"
    ],
    "address": '大阪府茨木市天王2丁目1-13',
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
    "id": "HKK-11",
    "stationNumber": "HK-69",
    "lineId": "hankyu_kyoto",
    "number": 11,
    "name": "茨木市",
    "nameKana": 'いばらきし',
    "nameEn": 'Ibaraki-shi',
    "lat": 34.816656,
    "lng": 135.575857,
    "transfers": [],
    "address": '大阪府茨木市永代町1-5',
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
    "id": "HKK-12",
    "stationNumber": "HK-70",
    "lineId": "hankyu_kyoto",
    "number": 12,
    "name": "総持寺",
    "nameKana": 'そうじじ',
    "nameEn": 'Sojiji',
    "lat": 34.826993,
    "lng": 135.584605,
    "transfers": [],
    "address": '大阪府茨木市総持寺駅前町7-3',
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
    "id": "HKK-13",
    "stationNumber": "HK-71",
    "lineId": "hankyu_kyoto",
    "number": 13,
    "name": "富田",
    "nameKana": 'とんだ',
    "nameEn": 'Tonda',
    "lat": 34.8351,
    "lng": 135.592612,
    "transfers": [],
    "address": '大阪府高槻市富田町3丁目4-10',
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
    "id": "HKK-14",
    "stationNumber": "HK-72",
    "lineId": "hankyu_kyoto",
    "number": 14,
    "name": "高槻市",
    "nameKana": 'たかつきし',
    "nameEn": 'Takatsuki-shi',
    "lat": 34.849854,
    "lng": 135.623254,
    "transfers": [],
    "address": '大阪府高槻市城北町2丁目1-18',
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
    "id": "HKK-15",
    "stationNumber": "HK-73",
    "lineId": "hankyu_kyoto",
    "number": 15,
    "name": "上牧",
    "nameKana": 'かんまき',
    "nameEn": 'Kammaki',
    "lat": 34.872107,
    "lng": 135.661727,
    "transfers": [],
    "address": '大阪府高槻市神内2丁目1-5',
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
    "id": "HKK-16",
    "stationNumber": "HK-74",
    "lineId": "hankyu_kyoto",
    "number": 16,
    "name": "水無瀬",
    "nameKana": 'みなせ',
    "nameEn": 'Minase',
    "lat": 34.877582,
    "lng": 135.667558,
    "transfers": [],
    "address": '大阪府三島郡島本町水無瀬1丁目17',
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
    "id": "HKK-17",
    "stationNumber": "HK-75",
    "lineId": "hankyu_kyoto",
    "number": 17,
    "name": "大山崎",
    "nameKana": 'おおやまざき',
    "nameEn": 'Oyamazaki',
    "lat": 34.891454,
    "lng": 135.681604,
    "transfers": [],
    "address": '京都府乙訓郡大山崎町字大山崎小字明島13-2',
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
    "id": "HKK-18",
    "stationNumber": "HK-76",
    "lineId": "hankyu_kyoto",
    "number": 18,
    "name": "西山天王山",
    "nameKana": 'にしやまてんのうざん',
    "nameEn": 'Nishiyama-Tennozan',
    "lat": 34.913192,
    "lng": 135.688561,
    "transfers": [],
    "address": '京都府長岡京市友岡4丁目22-1',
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
    "id": "HKK-19",
    "stationNumber": "HK-77",
    "lineId": "hankyu_kyoto",
    "number": 19,
    "name": "長岡天神",
    "nameKana": 'ながおかてんじん',
    "nameEn": 'Nagaoka-tenjin',
    "lat": 34.925352,
    "lng": 135.692725,
    "transfers": [],
    "address": '京都府長岡京市天神1丁目30-1',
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
    "id": "HKK-20",
    "stationNumber": "HK-78",
    "lineId": "hankyu_kyoto",
    "number": 20,
    "name": "西向日",
    "nameKana": 'にしむこう',
    "nameEn": 'Nishi-muko',
    "lat": 34.940512,
    "lng": 135.703233,
    "transfers": [],
    "address": '京都府向日市上植野町南開23-1',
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
    "id": "HKK-21",
    "stationNumber": "HK-79",
    "lineId": "hankyu_kyoto",
    "number": 21,
    "name": "東向日",
    "nameKana": 'ひがしむこう',
    "nameEn": 'Higashi-muko',
    "lat": 34.953589,
    "lng": 135.704756,
    "transfers": [],
    "address": '京都府向日市寺戸町小佃5-2',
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
    "id": "HKK-22",
    "stationNumber": "HK-80",
    "lineId": "hankyu_kyoto",
    "number": 22,
    "name": "洛西口",
    "nameKana": 'らくさいぐち',
    "nameEn": 'Rakusaiguchi',
    "lat": 34.963803,
    "lng": 135.703175,
    "transfers": [],
    "address": '京都府京都市西京区川島六ノ坪町59-2',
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
    "id": "HKK-23",
    "stationNumber": "HK-81",
    "lineId": "hankyu_kyoto",
    "number": 23,
    "name": "桂",
    "nameKana": 'かつら',
    "nameEn": 'Katsura',
    "lat": 34.979432,
    "lng": 135.703242,
    "transfers": [
      "阪急嵐山線"
    ],
    "address": '京都府京都市西京区川島北裏町97-2',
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
    "id": "HKK-24",
    "stationNumber": "HK-82",
    "lineId": "hankyu_kyoto",
    "number": 24,
    "name": "西京極",
    "nameKana": 'にしきょうごく',
    "nameEn": 'Nishikyogoku',
    "lat": 34.992493,
    "lng": 135.718356,
    "transfers": [],
    "address": '京都府京都市右京区西京極西池田町2',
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
    "id": "HKK-25",
    "stationNumber": "HK-83",
    "lineId": "hankyu_kyoto",
    "number": 25,
    "name": "西院",
    "nameKana": 'さい',
    "nameEn": 'Sai',
    "lat": 35.00359,
    "lng": 135.731766,
    "transfers": [],
    "address": '京都府京都市中京区壬生仙念町16',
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
    "id": "HKK-26",
    "stationNumber": "HK-84",
    "lineId": "hankyu_kyoto",
    "number": 26,
    "name": "大宮",
    "nameKana": 'おおみや',
    "nameEn": 'Omiya',
    "lat": 35.003665,
    "lng": 135.748588,
    "transfers": [],
    "address": '京都府京都市中京区四条通大宮西入錦大宮町',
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
    "id": "HKK-27",
    "stationNumber": "HK-85",
    "lineId": "hankyu_kyoto",
    "number": 27,
    "name": "烏丸",
    "nameKana": 'からすま',
    "nameEn": 'Karasuma',
    "lat": 35.003645,
    "lng": 135.760449,
    "transfers": [
      "京都市営地下鉄烏丸線"
    ],
    "address": '京都府京都市下京区函谷鉾町',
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
    "id": "HKK-28",
    "stationNumber": "HK-86",
    "lineId": "hankyu_kyoto",
    "number": 28,
    "name": "京都河原町",
    "nameKana": 'きょうとかわらまち',
    "nameEn": 'Kyoto Kawaramachi',
    "lat": 35.003716,
    "lng": 135.76961,
    "transfers": [],
    "address": '京都府京都市下京区真町',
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
  }
];
