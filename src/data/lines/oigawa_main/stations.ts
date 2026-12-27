import type { Station } from '../../../types';

export const OIGAWA_MAIN_STATIONS: Station[] = [
  {
    "id": "OIG-01",
    "lineId": "oigawa_main",
    "number": 1,
    "name": "金谷",
    "nameKana": 'かなや',
    "nameEn": 'Kanaya',
    "lat": 34.819721,
    "lng": 138.12622,
    "transfers": [
      "JR東海道本線（熱海～豊橋）"
    ],
    "address": '静岡県島田市金谷田町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "OIG-02",
    "lineId": "oigawa_main",
    "number": 2,
    "name": "新金谷",
    "nameKana": 'しんかなや',
    "nameEn": 'Shin-Kanaya',
    "lat": 34.82579,
    "lng": 138.137628,
    "transfers": [],
    "address": '静岡県島田市金谷東2丁目1112-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "OIG-03",
    "lineId": "oigawa_main",
    "number": 3,
    "name": "代官町",
    "nameKana": 'だいかんちょう',
    "nameEn": 'Daikanchō',
    "lat": 34.835508,
    "lng": 138.126051,
    "transfers": [],
    "address": '静岡県島田市金谷代官町',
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
    "id": "OIG-04",
    "lineId": "oigawa_main",
    "number": 4,
    "name": "日切",
    "nameKana": 'ひぎり',
    "nameEn": 'Higiri',
    "lat": 34.839317,
    "lng": 138.122292,
    "transfers": [],
    "address": '静岡県島田市島852-3',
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
    "id": "OIG-05",
    "lineId": "oigawa_main",
    "number": 5,
    "name": "合格",
    "nameKana": 'ごうかく',
    "nameEn": 'Goukaku',
    "lat": 34.844948,
    "lng": 138.120741,
    "transfers": [],
    "address": '静岡県島田市竹下442-3',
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
    "id": "OIG-06",
    "lineId": "oigawa_main",
    "number": 6,
    "name": "門出",
    "nameKana": 'かどで',
    "nameEn": 'Kadode',
    "lat": 34.85015,
    "lng": 138.119342,
    "transfers": [],
    "address": '静岡県島田市横岡新田245-3',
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
    "id": "OIG-07",
    "lineId": "oigawa_main",
    "number": 7,
    "name": "神尾",
    "nameKana": 'かみお',
    "nameEn": 'Kamio',
    "lat": 34.882914,
    "lng": 138.101671,
    "transfers": [],
    "address": '静岡県島田市神尾244-1',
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
    "id": "OIG-08",
    "lineId": "oigawa_main",
    "number": 8,
    "name": "福用",
    "nameKana": 'ふくよう',
    "nameEn": 'Fukuyō',
    "lat": 34.901601,
    "lng": 138.089953,
    "transfers": [],
    "address": '静岡県島田市福用1001-2',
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
    "id": "OIG-09",
    "lineId": "oigawa_main",
    "number": 9,
    "name": "大和田",
    "nameKana": 'おわだ',
    "nameEn": 'Owada',
    "lat": 34.920719,
    "lng": 138.082442,
    "transfers": [],
    "address": '静岡県島田市川根町家山4167',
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
    "id": "OIG-10",
    "lineId": "oigawa_main",
    "number": 10,
    "name": "家山",
    "nameKana": 'いえやま',
    "nameEn": 'Ieyama',
    "lat": 34.940206,
    "lng": 138.077812,
    "transfers": [],
    "address": '静岡県島田市川根町家山4152-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "OIG-11",
    "lineId": "oigawa_main",
    "number": 11,
    "name": "抜里",
    "nameKana": 'ぬくり',
    "nameEn": 'Nukuri',
    "lat": 34.953134,
    "lng": 138.087769,
    "transfers": [],
    "address": '静岡県島田市川根町抜里1125-4',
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
    "id": "OIG-12",
    "lineId": "oigawa_main",
    "number": 12,
    "name": "川根温泉笹間渡",
    "nameKana": 'かわねおんせんささまど',
    "nameEn": 'Kawaneonsen-Sasamado',
    "lat": 34.96226,
    "lng": 138.086239,
    "transfers": [],
    "address": '静岡県島田市川根町笹間渡436-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "OIG-13",
    "lineId": "oigawa_main",
    "number": 13,
    "name": "地名",
    "nameKana": 'じな',
    "nameEn": 'Jina',
    "lat": 34.98598,
    "lng": 138.087182,
    "transfers": [],
    "address": '静岡県榛原郡川根本町地名360-11',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
    "id": "OIG-14",
    "lineId": "oigawa_main",
    "number": 14,
    "name": "塩郷",
    "nameKana": 'しおごう',
    "nameEn": 'Shiogō',
    "lat": 34.997863,
    "lng": 138.090429,
    "transfers": [],
    "address": '静岡県榛原郡川根本町下泉199-9',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
    "id": "OIG-15",
    "lineId": "oigawa_main",
    "number": 15,
    "name": "下泉",
    "nameKana": 'しもいずみ',
    "nameEn": 'Shimoizumi',
    "lat": 35.021977,
    "lng": 138.090049,
    "transfers": [],
    "address": '静岡県榛原郡川根本町下泉253',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
    "id": "OIG-16",
    "lineId": "oigawa_main",
    "number": 16,
    "name": "田野口",
    "nameKana": 'たのくち',
    "nameEn": 'Tanokuchi',
    "lat": 35.051423,
    "lng": 138.095437,
    "transfers": [],
    "address": '静岡県榛原郡川根本町田野口246-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
    "id": "OIG-17",
    "lineId": "oigawa_main",
    "number": 17,
    "name": "駿河徳山",
    "nameKana": 'するがとくやま',
    "nameEn": 'Suruga-Tokuyama',
    "lat": 35.074368,
    "lng": 138.110571,
    "transfers": [],
    "address": '静岡県榛原郡川根本町徳山737-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
    "id": "OIG-18",
    "lineId": "oigawa_main",
    "number": 18,
    "name": "青部",
    "nameKana": 'あおべ',
    "nameEn": 'Aobe',
    "lat": 35.089592,
    "lng": 138.115746,
    "transfers": [],
    "address": '静岡県榛原郡川根本町青部144-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
    "id": "OIG-19",
    "lineId": "oigawa_main",
    "number": 19,
    "name": "崎平",
    "nameKana": 'さきだいら',
    "nameEn": 'Sakidaira',
    "lat": 35.091587,
    "lng": 138.127241,
    "transfers": [],
    "address": '静岡県榛原郡川根本町崎平21-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
    "id": "OIG-20",
    "lineId": "oigawa_main",
    "number": 20,
    "name": "千頭",
    "nameKana": 'せんず',
    "nameEn": 'Senzu',
    "lat": 35.107943,
    "lng": 138.137694,
    "transfers": [
      "大井川鐵道井川線"
    ],
    "address": '静岡県榛原郡川根本町千頭1216-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "substitution_bus"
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
