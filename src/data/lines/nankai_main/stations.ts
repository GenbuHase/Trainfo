import type { Station } from '../../../types';

export const NANKAI_MAIN_STATIONS: Station[] = [
  {
    "id": "NK-01",
    "stationNumber": "NK01",
    "lineId": "nankai_main",
    "number": 1,
    "name": "難波",
    "nameKana": "なんば",
    "nameEn": 'Namba',
    "lat": 34.663592,
    "lng": 135.501899,
    "transfers": [
      "南海高野線",
      "Osaka Metro御堂筋線",
      "Osaka Metro四つ橋線",
      "Osaka Metro千日前線",
      "近鉄難波線",
      "阪神なんば線",
      "JR大和路線"
    ],
    "address": "大阪府大阪市中央区難波",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express', 'limited_exp'],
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
    "id": "NK-02",
    "stationNumber": "NK03",
    "lineId": "nankai_main",
    "number": 2,
    "name": "新今宮",
    "nameKana": 'しんいまみや',
    "nameEn": 'Shin-Imamiya',
    "lat": 34.650126,
    "lng": 135.500282,
    "transfers": [
      "JR大阪環状線",
      "JR大和路線",
      "阪堺阪堺線"
    ],
    "address": '大阪府大阪市浪速区恵美須西三丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express', 'limited_exp'],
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
    "id": "NK-03",
    "stationNumber": "NK05",
    "lineId": "nankai_main",
    "number": 3,
    "name": "天下茶屋",
    "nameKana": 'てんがちゃや',
    "nameEn": 'Tengachaya',
    "lat": 34.637538,
    "lng": 135.496675,
    "transfers": [
      "Osaka Metro堺筋線",
      "南海高野線"
    ],
    "address": '大阪府大阪市西成区岸里1丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express', 'limited_exp'],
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
    "id": "NK-04",
    "stationNumber": "NK06",
    "lineId": "nankai_main",
    "number": 4,
    "name": "岸里玉出",
    "nameKana": 'きしのさとたまで',
    "nameEn": 'Kishinosato-tamade',
    "lat": 34.629508,
    "lng": 135.494608,
    "transfers": [
      "南海汐見橋線"
    ],
    "address": '大阪府大阪市西成区玉出東1丁目1-17',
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
    "id": "NK-05",
    "stationNumber": "NK07",
    "lineId": "nankai_main",
    "number": 5,
    "name": "粉浜",
    "nameKana": 'こはま',
    "nameEn": 'Kohama',
    "lat": 34.618232,
    "lng": 135.491762,
    "transfers": [],
    "address": '大阪府大阪市住吉区東粉浜3丁目23-25',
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
    "id": "NK-06",
    "stationNumber": "NK08",
    "lineId": "nankai_main",
    "number": 6,
    "name": "住吉大社",
    "nameKana": 'すみよしたいしゃ',
    "nameEn": 'Sumiyoshitaisha',
    "lat": 34.612894,
    "lng": 135.490326,
    "transfers": [],
    "address": '大阪府大阪市住吉区長峡町3番14号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'airport_exp'],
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
    "id": "NK-07",
    "stationNumber": "NK09",
    "lineId": "nankai_main",
    "number": 7,
    "name": "住ノ江",
    "nameKana": 'すみのえ',
    "nameEn": 'Suminoe',
    "lat": 34.605555,
    "lng": 135.487237,
    "transfers": [],
    "address": '大阪府大阪市住之江区西住之江1丁目1-41',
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
    "id": "NK-08",
    "stationNumber": "NK10",
    "lineId": "nankai_main",
    "number": 8,
    "name": "七道",
    "nameKana": 'しちどう',
    "nameEn": 'Shichido',
    "lat": 34.592493,
    "lng": 135.480678,
    "transfers": [],
    "address": '大阪府堺市堺区三宝町1丁',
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
    "id": "NK-09",
    "stationNumber": "NK11",
    "lineId": "nankai_main",
    "number": 9,
    "name": "堺",
    "nameKana": 'さかい',
    "nameEn": 'Sakai',
    "lat": 34.581906,
    "lng": 135.468834,
    "transfers": [],
    "address": '大阪府堺市堺区戎島町3丁',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express', 'limited_exp'],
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
    "id": "NK-10",
    "stationNumber": "NK12",
    "lineId": "nankai_main",
    "number": 10,
    "name": "湊",
    "nameKana": 'みなと',
    "nameEn": 'Minato',
    "lat": 34.570592,
    "lng": 135.459942,
    "transfers": [],
    "address": '大阪府堺市堺区出島町2丁5',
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
    "id": "NK-11",
    "stationNumber": "NK13",
    "lineId": "nankai_main",
    "number": 11,
    "name": "石津川",
    "nameKana": 'いしづがわ',
    "nameEn": 'Ishizugawa',
    "lat": 34.559389,
    "lng": 135.453236,
    "transfers": [],
    "address": '大阪府堺市西区浜寺石津町中三丁15番19号',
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
    "id": "NK-12",
    "stationNumber": "NK14",
    "lineId": "nankai_main",
    "number": 12,
    "name": "諏訪ノ森",
    "nameKana": 'すわのもり',
    "nameEn": 'Suwanomori',
    "lat": 34.550337,
    "lng": 135.448385,
    "transfers": [],
    "address": '大阪府堺市西区浜寺諏訪森町西2丁78',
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
    "id": "NK-13",
    "stationNumber": "NK15",
    "lineId": "nankai_main",
    "number": 13,
    "name": "浜寺公園",
    "nameKana": 'はまでらこうえん',
    "nameEn": 'Hamaderakōen',
    "lat": 34.541069,
    "lng": 135.444392,
    "transfers": [],
    "address": '大阪府堺市西区浜寺公園町2丁188',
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
    "id": "NK-14",
    "stationNumber": "NK16",
    "lineId": "nankai_main",
    "number": 14,
    "name": "羽衣",
    "nameKana": 'はごろも',
    "nameEn": 'Hagoromo',
    "lat": 34.533939,
    "lng": 135.441552,
    "transfers": [
      "JR羽衣線",
      "南海高師浜線"
    ],
    "address": '大阪府高石市羽衣1丁目15-16',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express'],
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
    "id": "NK-15",
    "stationNumber": "NK17",
    "lineId": "nankai_main",
    "number": 15,
    "name": "高石",
    "nameKana": 'たかいし',
    "nameEn": 'Takaishi',
    "lat": 34.521677,
    "lng": 135.433001,
    "transfers": [],
    "address": '大阪府高石市千代田1丁目10-18',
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
    "id": "NK-16",
    "stationNumber": "NK18",
    "lineId": "nankai_main",
    "number": 16,
    "name": "北助松",
    "nameKana": 'きたすけまつ',
    "nameEn": 'Kita-Sukematsu',
    "lat": 34.514804,
    "lng": 135.423152,
    "transfers": [],
    "address": '大阪府泉大津市東助松町1丁目11-1',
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
    "id": "NK-17",
    "stationNumber": "NK19",
    "lineId": "nankai_main",
    "number": 17,
    "name": "松ノ浜",
    "nameKana": 'まつのはま',
    "nameEn": 'Matsunohama',
    "lat": 34.508978,
    "lng": 135.41478,
    "transfers": [],
    "address": '大阪府泉大津市二田町1丁目1-15',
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
    "id": "NK-18",
    "stationNumber": "NK20",
    "lineId": "nankai_main",
    "number": 18,
    "name": "泉大津",
    "nameKana": 'いずみおおつ',
    "nameEn": 'Izumiōtsu',
    "lat": 34.503228,
    "lng": 135.406657,
    "transfers": [],
    "address": '大阪府泉大津市旭町19-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express'],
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
    "id": "NK-19",
    "stationNumber": "NK21",
    "lineId": "nankai_main",
    "number": 19,
    "name": "忠岡",
    "nameKana": 'ただおか',
    "nameEn": 'Tadaoka',
    "lat": 34.488535,
    "lng": 135.397639,
    "transfers": [],
    "address": '大阪府泉北郡忠岡町忠岡南1丁目5-1',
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
    "id": "NK-20",
    "stationNumber": "NK22",
    "lineId": "nankai_main",
    "number": 20,
    "name": "春木",
    "nameKana": 'はるき',
    "nameEn": 'Haruki',
    "lat": 34.477469,
    "lng": 135.391989,
    "transfers": [],
    "address": '大阪府岸和田市春木若松町14-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express'],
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
    "id": "NK-21",
    "stationNumber": "NK23",
    "lineId": "nankai_main",
    "number": 21,
    "name": "和泉大宮",
    "nameKana": 'いずみおおみや',
    "nameEn": 'Izumi-Ōmiya',
    "lat": 34.467597,
    "lng": 135.384681,
    "transfers": [],
    "address": '大阪府岸和田市上野町東13-1',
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
    "id": "NK-22",
    "stationNumber": "NK24",
    "lineId": "nankai_main",
    "number": 22,
    "name": "岸和田",
    "nameKana": 'きしわだ',
    "nameEn": 'Kishiwada',
    "lat": 34.460317,
    "lng": 135.378121,
    "transfers": [],
    "address": '大阪府岸和田市宮本町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express', 'limited_exp'],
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
    "id": "NK-23",
    "stationNumber": "NK25",
    "lineId": "nankai_main",
    "number": 23,
    "name": "蛸地蔵",
    "nameKana": 'たこじぞう',
    "nameEn": 'Takojizō',
    "lat": 34.456246,
    "lng": 135.369882,
    "transfers": [],
    "address": '大阪府岸和田市岸城町16-1',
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
    "id": "NK-24",
    "stationNumber": "NK26",
    "lineId": "nankai_main",
    "number": 24,
    "name": "貝塚",
    "nameKana": 'かいづか',
    "nameEn": 'Kaizuka',
    "lat": 34.445517,
    "lng": 135.357597,
    "transfers": [
      "水間鉄道水間線"
    ],
    "address": '大阪府貝塚市海塚1丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express'],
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
    "id": "NK-25",
    "stationNumber": "NK27",
    "lineId": "nankai_main",
    "number": 25,
    "name": "二色浜",
    "nameKana": 'にしきのはま',
    "nameEn": 'Nishikinohama',
    "lat": 34.432495,
    "lng": 135.345104,
    "transfers": [],
    "address": '大阪府貝塚市澤647-2',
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
    "id": "NK-26",
    "stationNumber": "NK28",
    "lineId": "nankai_main",
    "number": 26,
    "name": "鶴原",
    "nameKana": 'つるはら',
    "nameEn": 'Tsuruhara',
    "lat": 34.426679,
    "lng": 135.338606,
    "transfers": [],
    "address": '大阪府泉佐野市鶴原1丁目1-26',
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
    "id": "NK-27",
    "stationNumber": "NK29",
    "lineId": "nankai_main",
    "number": 27,
    "name": "井原里",
    "nameKana": 'いはらのさと',
    "nameEn": 'Iharanosato',
    "lat": 34.419585,
    "lng": 135.330703,
    "transfers": [],
    "address": '大阪府泉佐野市下瓦屋1丁目1-57',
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
    "id": "NK-28",
    "stationNumber": "NK30",
    "lineId": "nankai_main",
    "number": 28,
    "name": "泉佐野",
    "nameKana": 'いずみさの',
    "nameEn": 'Izumisano',
    "lat": 34.411133,
    "lng": 135.316995,
    "transfers": [
      "南海空港線"
    ],
    "address": '大阪府泉佐野市上町3丁目11-41',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'airport_exp', 'express', 'limited_exp'],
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
    "id": "NK-29",
    "stationNumber": "NK31",
    "lineId": "nankai_main",
    "number": 29,
    "name": "羽倉崎",
    "nameKana": 'はぐらざき',
    "nameEn": 'Hagurazaki',
    "lat": 34.399446,
    "lng": 135.299835,
    "transfers": [],
    "address": '大阪府泉佐野市羽倉崎1丁目1-24',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp'],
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
    "id": "NK-30",
    "stationNumber": "NK32",
    "lineId": "nankai_main",
    "number": 30,
    "name": "吉見ノ里",
    "nameKana": 'よしみのさと',
    "nameEn": 'Yoshiminosato',
    "lat": 34.391162,
    "lng": 135.289465,
    "transfers": [],
    "address": '大阪府泉南郡田尻町吉見603',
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
    "id": "NK-31",
    "stationNumber": "NK33",
    "lineId": "nankai_main",
    "number": 31,
    "name": "岡田浦",
    "nameKana": 'おかだうら',
    "nameEn": 'Okadaura',
    "lat": 34.384373,
    "lng": 135.276556,
    "transfers": [],
    "address": '大阪府泉南市岡田5丁目24-3',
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
    "id": "NK-32",
    "stationNumber": "NK34",
    "lineId": "nankai_main",
    "number": 32,
    "name": "樽井",
    "nameKana": 'たるい',
    "nameEn": 'Tarui',
    "lat": 34.37427,
    "lng": 135.261485,
    "transfers": [],
    "address": '大阪府泉南市樽井5丁目41-1',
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
    "id": "NK-33",
    "stationNumber": "NK35",
    "lineId": "nankai_main",
    "number": 33,
    "name": "尾崎",
    "nameKana": 'おざき',
    "nameEn": 'Ozaki',
    "lat": 34.36154,
    "lng": 135.24074,
    "transfers": [],
    "address": '大阪府阪南市尾崎町95-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'limited_exp'],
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
    "id": "NK-34",
    "stationNumber": "NK36",
    "lineId": "nankai_main",
    "number": 34,
    "name": "鳥取ノ荘",
    "nameKana": 'とっとりのしょう',
    "nameEn": 'Tottorinoshō',
    "lat": 34.351332,
    "lng": 135.2317,
    "transfers": [],
    "address": '大阪府阪南市鳥取665',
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
    "id": "NK-35",
    "stationNumber": "NK37",
    "lineId": "nankai_main",
    "number": 35,
    "name": "箱作",
    "nameKana": 'はこつくり',
    "nameEn": 'Hakotsukuri',
    "lat": 34.341445,
    "lng": 135.21278,
    "transfers": [],
    "address": '大阪府阪南市箱作320',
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
    "id": "NK-36",
    "stationNumber": "NK38",
    "lineId": "nankai_main",
    "number": 36,
    "name": "淡輪",
    "nameKana": 'たんのわ',
    "nameEn": 'Tannowa',
    "lat": 34.331343,
    "lng": 135.178359,
    "transfers": [],
    "address": '大阪府泉南郡岬町淡輪1193',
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
    "id": "NK-37",
    "stationNumber": "NK39",
    "lineId": "nankai_main",
    "number": 37,
    "name": "みさき公園",
    "nameKana": 'みさきこうえん',
    "nameEn": 'Misaki-kōen',
    "lat": 34.324191,
    "lng": 135.16119,
    "transfers": [
      "南海多奈川線"
    ],
    "address": '大阪府泉南郡岬町淡輪3714',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'limited_exp'],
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
    "id": "NK-38",
    "stationNumber": "NK40",
    "lineId": "nankai_main",
    "number": 38,
    "name": "孝子",
    "nameKana": 'きょうし',
    "nameEn": 'Kyōshi',
    "lat": 34.290827,
    "lng": 135.150853,
    "transfers": [],
    "address": '大阪府泉南郡岬町孝子602',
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
    "id": "NK-39",
    "stationNumber": "NK41",
    "lineId": "nankai_main",
    "number": 39,
    "name": "和歌山大学前",
    "nameKana": 'わかやまだいがくまえ',
    "nameEn": 'Wakayamadaigakumae',
    "lat": 34.276359,
    "lng": 135.147098,
    "transfers": [],
    "address": '和歌山県和歌山市ふじと台212',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'limited_exp'],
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
    "id": "NK-40",
    "stationNumber": "NK42",
    "lineId": "nankai_main",
    "number": 40,
    "name": "紀ノ川",
    "nameKana": 'きのかわ',
    "nameEn": 'Kinokawa',
    "lat": 34.255137,
    "lng": 135.165562,
    "transfers": [
      "南海加太線"
    ],
    "address": '和歌山県和歌山市市小路162-3',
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
    "id": "NK-41",
    "stationNumber": "NK43",
    "lineId": "nankai_main",
    "number": 41,
    "name": "和歌山市",
    "nameKana": 'わかやまし',
    "nameEn": 'Wakayamashi',
    "lat": 34.236902,
    "lng": 135.166649,
    "transfers": [
      "JRきのくに線",
      "南海和歌山港線"
    ],
    "address": '和歌山県和歌山市東蔵前丁3-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'limited_exp'],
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
