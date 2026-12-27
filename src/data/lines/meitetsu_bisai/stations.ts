import type { Station } from '../../../types';

export const MEITETSU_BISAI_STATIONS: Station[] = [
  {
    "id": "BS-01",
    "stationNumber": "TB11",
    "lineId": "meitetsu_bisai",
    "number": 1,
    "name": "弥富",
    "nameKana": 'やとみ',
    "nameEn": 'Yatomi',
    "lat": 35.114207,
    "lng": 136.725799,
    "transfers": [
      "JR関西本線（名古屋～亀山）",
      "近鉄名古屋線"
    ],
    "address": '愛知県弥富市鯏浦町',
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
      "ticketOffice": true
    }
  },
  {
    "id": "BS-02",
    "stationNumber": "TB10",
    "lineId": "meitetsu_bisai",
    "number": 2,
    "name": "五ノ三",
    "nameKana": 'ごのさん',
    "nameEn": 'Gonosan',
    "lat": 35.129721,
    "lng": 136.711444,
    "transfers": [],
    "address": '愛知県弥富市五之三町西本田27番地',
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
    "id": "BS-03",
    "stationNumber": "TB09",
    "lineId": "meitetsu_bisai",
    "number": 3,
    "name": "佐屋",
    "nameKana": 'さや',
    "nameEn": 'Saya',
    "lat": 35.147288,
    "lng": 136.716467,
    "transfers": [],
    "address": '愛知県愛西市須依町佐原2277番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "BS-04",
    "stationNumber": "TB08",
    "lineId": "meitetsu_bisai",
    "number": 4,
    "name": "日比野",
    "nameKana": 'ひびの',
    "nameEn": 'Hibino',
    "lat": 35.163773,
    "lng": 136.728603,
    "transfers": [],
    "address": '愛知県愛西市柚木町東田面793-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'limited_exp'],
    "isMajor": false,
    "facilities": {
      "elevator": true,
      "restroom": true,
      "multipurposeToilet": true,
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "BS-05",
    "stationNumber": "TB07",
    "lineId": "meitetsu_bisai",
    "number": 5,
    "name": "津島",
    "nameKana": 'つしま',
    "nameEn": 'Tsushima',
    "lat": 35.178222,
    "lng": 136.731146,
    "transfers": [
      "名鉄津島線"
    ],
    "address": '愛知県津島市錦町1-1',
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
    "id": "BS-06",
    "stationNumber": "BS01",
    "lineId": "meitetsu_bisai",
    "number": 6,
    "name": "町方",
    "nameKana": 'まちかた',
    "nameEn": 'Machikata',
    "lat": 35.189703,
    "lng": 136.727227,
    "transfers": [],
    "address": '愛知県愛西市町方町南堤外1',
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
    "id": "BS-07",
    "stationNumber": "BS02",
    "lineId": "meitetsu_bisai",
    "number": 7,
    "name": "六輪",
    "nameKana": 'ろくわ',
    "nameEn": 'Rokuwa',
    "lat": 35.202233,
    "lng": 136.729101,
    "transfers": [],
    "address": '愛知県稲沢市平和町須ヶ脇426番地',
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
    "id": "BS-08",
    "stationNumber": "BS03",
    "lineId": "meitetsu_bisai",
    "number": 8,
    "name": "渕高",
    "nameKana": 'ふちだか',
    "nameEn": 'Fuchidaka',
    "lat": 35.213899,
    "lng": 136.727325,
    "transfers": [],
    "address": '愛知県愛西市渕高町八畝割40番地',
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
    "id": "BS-09",
    "stationNumber": "BS04",
    "lineId": "meitetsu_bisai",
    "number": 9,
    "name": "丸渕",
    "nameKana": 'まるぶち',
    "nameEn": 'Marubuchi',
    "lat": 35.222496,
    "lng": 136.72892,
    "transfers": [],
    "address": '愛知県稲沢市祖父江町三丸渕駅通184番地',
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
    "id": "BS-10",
    "stationNumber": "BS05",
    "lineId": "meitetsu_bisai",
    "number": 10,
    "name": "上丸渕",
    "nameKana": 'かみまるぶち',
    "nameEn": 'Kami-Marubuchi',
    "lat": 35.234204,
    "lng": 136.73265,
    "transfers": [],
    "address": '愛知県稲沢市祖父江町三丸渕郷前48番地3',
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
    "id": "BS-11",
    "stationNumber": "BS06",
    "lineId": "meitetsu_bisai",
    "number": 11,
    "name": "森上",
    "nameKana": 'もりかみ',
    "nameEn": 'Morikami',
    "lat": 35.247235,
    "lng": 136.736818,
    "transfers": [],
    "address": '愛知県稲沢市祖父江町森上本郷七30',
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
    "id": "BS-12",
    "stationNumber": "BS07",
    "lineId": "meitetsu_bisai",
    "number": 12,
    "name": "山崎",
    "nameKana": 'やまざき',
    "nameEn": 'Yamazaki',
    "lat": 35.256079,
    "lng": 136.739317,
    "transfers": [],
    "address": '愛知県稲沢市祖父江町山崎中屋敷105番地1',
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
    "id": "BS-13",
    "stationNumber": "BS08",
    "lineId": "meitetsu_bisai",
    "number": 13,
    "name": "玉野",
    "nameKana": 'たまの',
    "nameEn": 'Tamano',
    "lat": 35.265978,
    "lng": 136.747539,
    "transfers": [],
    "address": '愛知県一宮市玉野字河端19番地',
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
    "id": "BS-14",
    "stationNumber": "BS09",
    "lineId": "meitetsu_bisai",
    "number": 14,
    "name": "萩原",
    "nameKana": 'はぎわら',
    "nameEn": 'Hagiwara',
    "lat": 35.276908,
    "lng": 136.757518,
    "transfers": [],
    "address": '愛知県一宮市萩原町串作字荒神田面1414',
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
    "id": "BS-15",
    "stationNumber": "BS10",
    "lineId": "meitetsu_bisai",
    "number": 15,
    "name": "二子",
    "nameKana": 'ふたご',
    "nameEn": 'Futago',
    "lat": 35.283819,
    "lng": 136.765739,
    "transfers": [],
    "address": '愛知県一宮市萩原町萩原字大日2903番地3',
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
    "id": "BS-16",
    "stationNumber": "BS11",
    "lineId": "meitetsu_bisai",
    "number": 16,
    "name": "苅安賀",
    "nameKana": 'かりやすか',
    "nameEn": 'Kariyasuka',
    "lat": 35.28712,
    "lng": 136.777963,
    "transfers": [],
    "address": '愛知県一宮市大和町苅安賀字上西之杁130番地',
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
    "id": "BS-17",
    "stationNumber": "BS12",
    "lineId": "meitetsu_bisai",
    "number": 17,
    "name": "観音寺",
    "nameKana": 'かんのんじ',
    "nameEn": 'Kannonji',
    "lat": 35.289883,
    "lng": 136.786484,
    "transfers": [],
    "address": '愛知県一宮市観音寺2丁目5番2号',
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
    "id": "BS-18",
    "stationNumber": "NH50",
    "lineId": "meitetsu_bisai",
    "number": 18,
    "name": "名鉄一宮",
    "nameKana": 'めいてついちのみや',
    "nameEn": 'Meitetsu-Ichinomiya',
    "lat": 35.302211,
    "lng": 136.796748,
    "transfers": [
      "名鉄名古屋本線",
      "JR東海道本線（豊橋～米原）"
    ],
    "address": '愛知県一宮市新生1丁目1-1',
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
    "id": "BS-19",
    "stationNumber": "BS21",
    "lineId": "meitetsu_bisai",
    "number": 19,
    "name": "西一宮",
    "nameKana": 'にしいちのみや',
    "nameEn": 'Nishi-Ichinomiya',
    "lat": 35.307496,
    "lng": 136.792134,
    "transfers": [],
    "address": '愛知県一宮市天王一丁目3番1号',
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
    "id": "BS-20",
    "stationNumber": "BS22",
    "lineId": "meitetsu_bisai",
    "number": 20,
    "name": "開明",
    "nameKana": 'かいめい',
    "nameEn": 'Kaimei',
    "lat": 35.319393,
    "lng": 136.773788,
    "transfers": [],
    "address": '愛知県一宮市開明字名古羅47番地1',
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
    "id": "BS-21",
    "stationNumber": "BS23",
    "lineId": "meitetsu_bisai",
    "number": 21,
    "name": "奥町",
    "nameKana": 'おくちょう',
    "nameEn": 'Okuchō',
    "lat": 35.324466,
    "lng": 136.76078,
    "transfers": [],
    "address": '愛知県一宮市奥町字南目草30番地1',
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
    "id": "BS-22",
    "stationNumber": "BS24",
    "lineId": "meitetsu_bisai",
    "number": 22,
    "name": "玉ノ井",
    "nameKana": 'たまのい',
    "nameEn": 'Tamanoi',
    "lat": 35.33509,
    "lng": 136.758105,
    "transfers": [],
    "address": '愛知県一宮市木曽川町玉ノ井字古井田140番地',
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
      "ticketOffice": true
    }
  }
];
