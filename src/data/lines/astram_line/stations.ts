import type { Station } from '../../../types';

export const ASTRAM_LINE_STATIONS: Station[] = [
  {
    "id": "AST-01",
    "lineId": "astram_line",
    "number": 1,
    "name": "本通",
    "nameKana": 'ほんどおり',
    "nameEn": 'Hondori (Peace Memorial Park)',
    "lat": 34.393809,
    "lng": 132.457167,
    "transfers": [
      "広島電鉄1号線"
    ],
    "address": '広島県広島市中区本通6-30',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "AST-02",
    "lineId": "astram_line",
    "number": 2,
    "name": "県庁前",
    "nameKana": 'けんちょうまえ',
    "nameEn": 'Kenchō-mae',
    "lat": 34.396686,
    "lng": 132.458136,
    "transfers": [
      "広島電鉄2号線"
    ],
    "address": '広島県広島市中区基町10-90',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-03",
    "lineId": "astram_line",
    "number": 3,
    "name": "城北",
    "nameKana": 'じょうほく',
    "nameEn": 'Jōhoku',
    "lat": 34.405386,
    "lng": 132.458777,
    "transfers": [],
    "address": '広島県広島市中区西白島町25-80',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-04",
    "lineId": "astram_line",
    "number": 4,
    "name": "新白島",
    "nameKana": 'しんはくしま',
    "nameEn": 'Shin-Hakushima',
    "lat": 34.407627,
    "lng": 132.460216,
    "transfers": [
      "JR山陽本線（糸崎～岩国）"
    ],
    "address": '広島県広島市中区西白島町5-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "AST-05",
    "lineId": "astram_line",
    "number": 5,
    "name": "白島",
    "nameKana": 'はくしま',
    "nameEn": 'Hakushima',
    "lat": 34.410928,
    "lng": 132.462693,
    "transfers": [],
    "address": '広島県広島市中区東白島町',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-06",
    "lineId": "astram_line",
    "number": 6,
    "name": "牛田",
    "nameKana": 'うした',
    "nameEn": 'Ushita',
    "lat": 34.417533,
    "lng": 132.464733,
    "transfers": [],
    "address": '広島県広島市東区牛田新町2丁目4-44',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-07",
    "lineId": "astram_line",
    "number": 7,
    "name": "不動院前",
    "nameKana": 'ふどういんまえ',
    "nameEn": 'Fudōin-mae',
    "lat": 34.426602,
    "lng": 132.468873,
    "transfers": [],
    "address": '広島県広島市東区牛田新町3丁目3-12',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-08",
    "lineId": "astram_line",
    "number": 8,
    "name": "祇園新橋北",
    "nameKana": 'ぎおんしんばしきた',
    "nameEn": 'Gionshimbashikita',
    "lat": 34.43524,
    "lng": 132.470816,
    "transfers": [],
    "address": '広島県広島市安佐南区西原4丁目43-28',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-09",
    "lineId": "astram_line",
    "number": 9,
    "name": "西原",
    "nameKana": 'にしはら',
    "nameEn": 'Nishihara',
    "lat": 34.443368,
    "lng": 132.474774,
    "transfers": [],
    "address": '広島県広島市安佐南区西原8丁目34-1',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-10",
    "lineId": "astram_line",
    "number": 10,
    "name": "中筋",
    "nameKana": 'なかすじ',
    "nameEn": 'Nakasuji',
    "lat": 34.451694,
    "lng": 132.476949,
    "transfers": [],
    "address": '広島県広島市安佐南区中筋2丁目6-17',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-11",
    "lineId": "astram_line",
    "number": 11,
    "name": "古市",
    "nameKana": 'ふるいち',
    "nameEn": 'Furuichi',
    "lat": 34.457689,
    "lng": 132.475169,
    "transfers": [],
    "address": '広島県広島市安佐南区中須1丁目1-16',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-12",
    "lineId": "astram_line",
    "number": 12,
    "name": "大町",
    "nameKana": 'おおまち',
    "nameEn": 'Ōmachi',
    "lat": 34.461428,
    "lng": 132.470872,
    "transfers": [
      "JR可部線"
    ],
    "address": '広島県広島市安佐南区大町東2丁目9-28',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "AST-13",
    "lineId": "astram_line",
    "number": 13,
    "name": "毘沙門台",
    "nameKana": 'びしゃもんだい',
    "nameEn": 'Bishamondai',
    "lat": 34.469566,
    "lng": 132.462662,
    "transfers": [],
    "address": '広島県広島市安佐南区毘沙門台1丁目7-45',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-14",
    "lineId": "astram_line",
    "number": 14,
    "name": "安東",
    "nameKana": 'やすひがし',
    "nameEn": 'Yasuhigashi',
    "lat": 34.474965,
    "lng": 132.453319,
    "transfers": [],
    "address": '広島県広島市安佐南区安東2丁目10-1',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-15",
    "lineId": "astram_line",
    "number": 15,
    "name": "上安",
    "nameKana": 'かみやす',
    "nameEn": 'Kamiyasu',
    "lat": 34.475694,
    "lng": 132.444733,
    "transfers": [],
    "address": '広島県広島市安佐南区上安2丁目30-10',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-16",
    "lineId": "astram_line",
    "number": 16,
    "name": "高取",
    "nameKana": 'たかとり',
    "nameEn": 'Takatori',
    "lat": 34.475129,
    "lng": 132.438142,
    "transfers": [],
    "address": '広島県広島市安佐南区高取北1丁目4-28',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-17",
    "lineId": "astram_line",
    "number": 17,
    "name": "長楽寺",
    "nameKana": 'ちょうらくじ',
    "nameEn": 'Chōrakuji',
    "lat": 34.472926,
    "lng": 132.431028,
    "transfers": [],
    "address": '広島県広島市安佐南区長楽寺1丁目28-37',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-18",
    "lineId": "astram_line",
    "number": 18,
    "name": "伴",
    "nameKana": 'とも',
    "nameEn": 'Tomo',
    "lat": 34.469873,
    "lng": 132.41911,
    "transfers": [],
    "address": '広島県広島市安佐南区伴東2丁目9-20',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-19",
    "lineId": "astram_line",
    "number": 19,
    "name": "大原",
    "nameKana": 'おおばら',
    "nameEn": 'Ōbara',
    "lat": 34.463205,
    "lng": 132.412755,
    "transfers": [],
    "address": '広島県広島市安佐南区伴東7丁目59-10',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-20",
    "lineId": "astram_line",
    "number": 20,
    "name": "伴中央",
    "nameKana": 'ともちゅうおう',
    "nameEn": 'Tomo-chūō',
    "lat": 34.455972,
    "lng": 132.405273,
    "transfers": [],
    "address": '広島県広島市安佐南区伴中央4丁目3-6',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-21",
    "lineId": "astram_line",
    "number": 21,
    "name": "大塚",
    "nameKana": 'おおづか',
    "nameEn": 'Ōzuka',
    "lat": 34.441558,
    "lng": 132.402864,
    "transfers": [],
    "address": '広島県広島市安佐南区大塚西3丁目21-13',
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
      "waitingRoom": true,
      "ticketOffice": false
    }
  },
  {
    "id": "AST-22",
    "lineId": "astram_line",
    "number": 22,
    "name": "広域公園前",
    "nameKana": 'こういきこうえんまえ',
    "nameEn": 'Kōiki-kōen-mae',
    "lat": 34.435379,
    "lng": 132.400194,
    "transfers": [],
    "address": '広島県広島市安佐南区大塚西4丁目4-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
