import type { Station } from '../../../types';

export const KEIHAN_MAIN_STATIONS: Station[] = [
  {
    "id": "KH-01",
    "stationNumber": "KH01",
    "lineId": "keihan_main",
    "number": 1,
    "name": "淀屋橋",
    "nameKana": 'よどやばし',
    "nameEn": 'Yodoyabashi',
    "lat": 34.692524,
    "lng": 135.5013,
    "transfers": [
      "Osaka Metro御堂筋線"
    ],
    "address": '大阪府大阪市中央区北浜3丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "KH-02",
    "stationNumber": "KH02",
    "lineId": "keihan_main",
    "number": 2,
    "name": "北浜",
    "nameKana": 'きたはま',
    "nameEn": 'Kitahama',
    "lat": 34.691747,
    "lng": 135.506877,
    "transfers": [
      "Osaka Metro堺筋線"
    ],
    "address": '大阪府大阪市中央区北浜1丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "KH-03",
    "stationNumber": "KH03",
    "lineId": "keihan_main",
    "number": 3,
    "name": "天満橋",
    "nameKana": 'てんまばし',
    "nameEn": 'Temmabashi',
    "lat": 34.690288,
    "lng": 135.516419,
    "transfers": [
      "京阪中之島線",
      "Osaka Metro谷町線"
    ],
    "address": '大阪府大阪市中央区天満橋京町1番1号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "KH-04",
    "stationNumber": "KH04",
    "lineId": "keihan_main",
    "number": 4,
    "name": "京橋",
    "nameKana": 'きょうばし',
    "nameEn": 'Kyobashi',
    "lat": 34.696782,
    "lng": 135.531384,
    "transfers": [
      "JR大阪環状線",
      "JR東西線",
      "JR学研都市線",
      "Osaka Metro長堀鶴見緑地線"
    ],
    "address": '大阪府大阪市都島区片町二丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "KH-05",
    "stationNumber": "KH05",
    "lineId": "keihan_main",
    "number": 5,
    "name": "野江",
    "nameKana": 'のえ',
    "nameEn": 'Noe',
    "lat": 34.707141,
    "lng": 135.543208,
    "transfers": [],
    "address": '大阪府大阪市城東区成育3丁目15-7',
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
    "id": "KH-06",
    "stationNumber": "KH06",
    "lineId": "keihan_main",
    "number": 6,
    "name": "関目",
    "nameKana": 'せきめ',
    "nameEn": 'Sekime',
    "lat": 34.712528,
    "lng": 135.546882,
    "transfers": [],
    "address": '大阪府大阪市城東区関目5丁目1',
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
    "id": "KH-07",
    "stationNumber": "KH07",
    "lineId": "keihan_main",
    "number": 7,
    "name": "森小路",
    "nameKana": 'もりしょうじ',
    "nameEn": 'Morishoji',
    "lat": 34.719368,
    "lng": 135.551651,
    "transfers": [],
    "address": '大阪府大阪市旭区森小路1丁目4-15',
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
    "id": "KH-08",
    "stationNumber": "KH08",
    "lineId": "keihan_main",
    "number": 8,
    "name": "千林",
    "nameKana": 'せんばやし',
    "nameEn": 'Sembayashi',
    "lat": 34.724317,
    "lng": 135.55499,
    "transfers": [],
    "address": '大阪府大阪市旭区千林1丁目11番15号',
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
    "id": "KH-09",
    "stationNumber": "KH09",
    "lineId": "keihan_main",
    "number": 9,
    "name": "滝井",
    "nameKana": 'たきい',
    "nameEn": 'Takii',
    "lat": 34.727614,
    "lng": 135.557254,
    "transfers": [],
    "address": '大阪府守口市紅屋町8-8',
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
    "id": "KH-10",
    "stationNumber": "KH10",
    "lineId": "keihan_main",
    "number": 10,
    "name": "土居",
    "nameKana": 'どい',
    "nameEn": 'Doi',
    "lat": 34.730725,
    "lng": 135.559908,
    "transfers": [],
    "address": '大阪府守口市文園町4-5',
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
    "id": "KH-11",
    "stationNumber": "KH11",
    "lineId": "keihan_main",
    "number": 11,
    "name": "守口市",
    "nameKana": 'もりぐちし',
    "nameEn": 'Moriguchishi',
    "lat": 34.73529,
    "lng": 135.565213,
    "transfers": [],
    "address": '大阪府守口市寺内町2丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "KH-12",
    "stationNumber": "KH12",
    "lineId": "keihan_main",
    "number": 12,
    "name": "西三荘",
    "nameKana": 'にしさんそう',
    "nameEn": 'Nishisanso',
    "lat": 34.737286,
    "lng": 135.575644,
    "transfers": [],
    "address": '大阪府門真市元町26-22',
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
    "id": "KH-13",
    "stationNumber": "KH13",
    "lineId": "keihan_main",
    "number": 13,
    "name": "門真市",
    "nameKana": 'かどまし',
    "nameEn": 'Kadomashi',
    "lat": 34.737918,
    "lng": 135.582422,
    "transfers": [
      "大阪モノレール本線"
    ],
    "address": '大阪府門真市新橋町36-7番地先',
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
    "id": "KH-14",
    "stationNumber": "KH14",
    "lineId": "keihan_main",
    "number": 14,
    "name": "古川橋",
    "nameKana": 'ふるかわばし',
    "nameEn": 'Furukawabashi',
    "lat": 34.740118,
    "lng": 135.59163,
    "transfers": [],
    "address": '大阪府門真市末広町482',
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
    "id": "KH-15",
    "stationNumber": "KH15",
    "lineId": "keihan_main",
    "number": 15,
    "name": "大和田",
    "nameKana": 'おおわだ',
    "nameEn": 'Owada',
    "lat": 34.743024,
    "lng": 135.60286,
    "transfers": [],
    "address": '大阪府門真市常称寺町201',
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
    "id": "KH-16",
    "stationNumber": "KH16",
    "lineId": "keihan_main",
    "number": 16,
    "name": "萱島",
    "nameKana": 'かやしま',
    "nameEn": 'Kayashima',
    "lat": 34.747338,
    "lng": 135.610839,
    "transfers": [],
    "address": '大阪府寝屋川市萱島本町198-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp'],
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
    "id": "KH-17",
    "stationNumber": "KH17",
    "lineId": "keihan_main",
    "number": 17,
    "name": "寝屋川市",
    "nameKana": 'ねやがわし',
    "nameEn": 'Neyagawashi',
    "lat": 34.764056,
    "lng": 135.620854,
    "transfers": [],
    "address": '大阪府寝屋川市早子町16-11',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp'],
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
    "id": "KH-18",
    "stationNumber": "KH18",
    "lineId": "keihan_main",
    "number": 18,
    "name": "香里園",
    "nameKana": 'こうりえん',
    "nameEn": 'Korien',
    "lat": 34.784761,
    "lng": 135.630963,
    "transfers": [],
    "address": '大阪府寝屋川市香里南之町19-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp'],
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
    "id": "KH-19",
    "stationNumber": "KH19",
    "lineId": "keihan_main",
    "number": 19,
    "name": "光善寺",
    "nameKana": "こうぜんじ",
    "nameEn": 'Kozenji',
    "lat": 34.797879,
    "lng": 135.630186,
    "transfers": [],
    "address": "大阪府枚方市北中振",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp'],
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
    "id": "KH-20",
    "stationNumber": "KH20",
    "lineId": "keihan_main",
    "number": 20,
    "name": "枚方公園",
    "nameKana": 'ひらかたこうえん',
    "nameEn": 'Hirakata-koen',
    "lat": 34.811391,
    "lng": 135.639403,
    "transfers": [],
    "address": '大阪府枚方市伊加賀東町3-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express'],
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
    "id": "KH-21",
    "stationNumber": "KH21",
    "lineId": "keihan_main",
    "number": 21,
    "name": "枚方市",
    "nameKana": 'ひらかたし',
    "nameEn": 'Hirakatashi',
    "lat": 34.816115,
    "lng": 135.648762,
    "transfers": [
      "京阪交野線"
    ],
    "address": '大阪府枚方市岡東町19-14',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp'],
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
    "id": "KH-22",
    "stationNumber": "KH22",
    "lineId": "keihan_main",
    "number": 22,
    "name": "御殿山",
    "nameKana": 'ごてんやま',
    "nameEn": 'Goten-yama',
    "lat": 34.829157,
    "lng": 135.653968,
    "transfers": [],
    "address": '大阪府枚方市御殿山町2-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp'],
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
    "id": "KH-23",
    "stationNumber": "KH23",
    "lineId": "keihan_main",
    "number": 23,
    "name": "牧野",
    "nameKana": 'まきの',
    "nameEn": 'Makino',
    "lat": 34.843847,
    "lng": 135.665604,
    "transfers": [],
    "address": '大阪府枚方市牧野阪2丁目4-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp'],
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
    "id": "KH-24",
    "stationNumber": "KH24",
    "lineId": "keihan_main",
    "number": 24,
    "name": "樟葉",
    "nameKana": 'くずは',
    "nameEn": 'Kuzuha',
    "lat": 34.861992,
    "lng": 135.675227,
    "transfers": [],
    "address": '大阪府枚方市楠葉花園町14-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp'],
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
    "id": "KH-25",
    "stationNumber": "KH25",
    "lineId": "keihan_main",
    "number": 25,
    "name": "橋本",
    "nameKana": 'はしもと',
    "nameEn": 'Hashimoto',
    "lat": 34.88174,
    "lng": 135.684059,
    "transfers": [],
    "address": '京都府八幡市橋本中ノ町37',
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
    "id": "KH-26",
    "stationNumber": "KH26",
    "lineId": "keihan_main",
    "number": 26,
    "name": "石清水八幡宮",
    "nameKana": 'いわしみずはちまんぐう',
    "nameEn": 'Iwashimizu-Hachimangu',
    "lat": 34.884613,
    "lng": 135.700061,
    "transfers": [
      "石清水八幡宮参道ケーブル"
    ],
    "address": '京都府八幡市八幡高坊8-7',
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
    "id": "KH-27",
    "stationNumber": "KH27",
    "lineId": "keihan_main",
    "number": 27,
    "name": "淀",
    "nameKana": 'よど',
    "nameEn": 'Yodo',
    "lat": 34.906503,
    "lng": 135.721189,
    "transfers": [],
    "address": '京都府京都市伏見区淀池上町14-2',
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
    "id": "KH-28",
    "stationNumber": "KH28",
    "lineId": "keihan_main",
    "number": 28,
    "name": "中書島",
    "nameKana": 'ちゅうしょじま',
    "nameEn": 'Chushojima',
    "lat": 34.926777,
    "lng": 135.760152,
    "transfers": [
      "京阪宇治線"
    ],
    "address": '京都府京都市伏見区葭島矢倉町59',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp'],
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
    "id": "KH-29",
    "stationNumber": "KH29",
    "lineId": "keihan_main",
    "number": 29,
    "name": "伏見桃山",
    "nameKana": 'ふしみももやま',
    "nameEn": 'Fushimi-momoyama',
    "lat": 34.932808,
    "lng": 135.76435,
    "transfers": [],
    "address": '京都府京都市伏見区京町3丁目173番地',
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
    "id": "KH-30",
    "stationNumber": "KH30",
    "lineId": "keihan_main",
    "number": 30,
    "name": "丹波橋",
    "nameKana": 'たんばばし',
    "nameEn": 'Tambabashi',
    "lat": 34.938908,
    "lng": 135.76538,
    "transfers": [
      "近鉄京都線"
    ],
    "address": '京都府京都市伏見区桃山筒井伊賀西町15',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp'],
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
    "id": "KH-31",
    "stationNumber": "KH31",
    "lineId": "keihan_main",
    "number": 31,
    "name": "墨染",
    "nameKana": 'すみぞめ',
    "nameEn": 'Sumizome',
    "lat": 34.948029,
    "lng": 135.769043,
    "transfers": [],
    "address": '京都府京都市伏見区墨染町691',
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
    "id": "KH-32",
    "stationNumber": "KH32",
    "lineId": "keihan_main",
    "number": 32,
    "name": "藤森",
    "nameKana": 'ふじのもり',
    "nameEn": 'Fujinomori',
    "lat": 34.956812,
    "lng": 135.77023,
    "transfers": [],
    "address": '京都府京都市伏見区深草極楽町764',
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
    "id": "KH-33",
    "stationNumber": "KH33",
    "lineId": "keihan_main",
    "number": 33,
    "name": "龍谷大前深草",
    "nameKana": 'りゅうこくだいまえふかくさ',
    "nameEn": 'Ryukokudai-mae-Fukakusa',
    "lat": 34.964358,
    "lng": 135.77012,
    "transfers": [],
    "address": '京都府京都市伏見区深草ススハキ町38',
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
    "id": "KH-34",
    "stationNumber": "KH34",
    "lineId": "keihan_main",
    "number": 34,
    "name": "伏見稲荷",
    "nameKana": 'ふしみいなり',
    "nameEn": 'Fushimi-Inari',
    "lat": 34.968892,
    "lng": 135.769239,
    "transfers": [],
    "address": '京都府京都市伏見区深草一ノ坪町33',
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
    "id": "KH-35",
    "stationNumber": "KH35",
    "lineId": "keihan_main",
    "number": 35,
    "name": "鳥羽街道",
    "nameKana": 'とばかいどう',
    "nameEn": 'Tobakaido',
    "lat": 34.973492,
    "lng": 135.770053,
    "transfers": [],
    "address": '京都府京都市東山区福稲下高松町4',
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
    "id": "KH-36",
    "stationNumber": "KH36",
    "lineId": "keihan_main",
    "number": 36,
    "name": "東福寺",
    "nameKana": 'とうふくじ',
    "nameEn": 'Tofukuji',
    "lat": 34.981259,
    "lng": 135.770003,
    "transfers": [
      "JR奈良線"
    ],
    "address": '京都府京都市東山区福稲岸ノ上町',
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
    "id": "KH-37",
    "stationNumber": "KH37",
    "lineId": "keihan_main",
    "number": 37,
    "name": "七条",
    "nameKana": 'しちじょう',
    "nameEn": 'Shichijō',
    "lat": 34.98907,
    "lng": 135.767937,
    "transfers": [],
    "address": '京都府京都市東山区下堀詰町七条大橋東詰',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "KH-38",
    "stationNumber": "KH38",
    "lineId": "keihan_main",
    "number": 38,
    "name": "清水五条",
    "nameKana": 'きよみずごじょう',
    "nameEn": 'Kiyomizu-gojo',
    "lat": 34.995604,
    "lng": 135.768493,
    "transfers": [],
    "address": '京都府京都市東山区宮川筋8丁目五条大橋東詰',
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
    "id": "KH-39",
    "stationNumber": "KH39",
    "lineId": "keihan_main",
    "number": 39,
    "name": "祇園四条",
    "nameKana": 'ぎおんしじょう',
    "nameEn": 'Gion-shijo',
    "lat": 35.003239,
    "lng": 135.771905,
    "transfers": [],
    "address": '京都府京都市東山区川端町四条大橋東詰',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "KH-40",
    "stationNumber": "KH40",
    "lineId": "keihan_main",
    "number": 40,
    "name": "三条",
    "nameKana": 'さんじょう',
    "nameEn": 'Sanjo',
    "lat": 35.009019,
    "lng": 135.772361,
    "transfers": [
      "京阪鴨東線",
      "京都市営地下鉄東西線"
    ],
    "address": '京都府京都市東山区大橋町三条大橋東詰',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'commuter_rapid_exp', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
