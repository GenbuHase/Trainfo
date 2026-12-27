import type { Station } from '../../../types';

export const JR_HAKUBI_STATIONS: Station[] = [
  {
    "id": "JRV-01",
    "lineId": "jr_hakubi",
    "number": 1,
    "name": "倉敷",
    "nameKana": 'くらしき',
    "nameEn": 'Kurashiki',
    "lat": 34.601987,
    "lng": 133.765715,
    "transfers": [
      "JR山陽本線（岡山～糸崎）",
      "水島臨海鉄道水島本線"
    ],
    "address": '岡山県倉敷市阿知1丁目1-1',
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
    "id": "JRV-02",
    "lineId": "jr_hakubi",
    "number": 2,
    "name": "清音",
    "nameKana": 'きよね',
    "nameEn": 'Kiyone',
    "lat": 34.6436,
    "lng": 133.73353,
    "transfers": [
      "井原鉄道井原線"
    ],
    "address": '岡山県総社市清音上中島185-2',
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
    "id": "JRV-03",
    "lineId": "jr_hakubi",
    "number": 3,
    "name": "総社",
    "nameKana": 'そうじゃ',
    "nameEn": 'Sōja',
    "lat": 34.673548,
    "lng": 133.737979,
    "transfers": [
      "JR吉備線（桃太郎線）",
      "井原鉄道井原線"
    ],
    "address": '岡山県総社市駅前1丁目1-1',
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
    "id": "JRV-04",
    "lineId": "jr_hakubi",
    "number": 4,
    "name": "豪渓",
    "nameKana": 'ごうけい',
    "nameEn": 'Gokei',
    "lat": 34.706253,
    "lng": 133.722582,
    "transfers": [],
    "address": '岡山県総社市宍粟362-2',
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
    "id": "JRV-05",
    "lineId": "jr_hakubi",
    "number": 5,
    "name": "日羽",
    "nameKana": 'ひわ',
    "nameEn": 'Hiwa',
    "lat": 34.715908,
    "lng": 133.68973,
    "transfers": [],
    "address": '岡山県総社市日羽1480-1',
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
    "id": "JRV-06",
    "lineId": "jr_hakubi",
    "number": 6,
    "name": "美袋",
    "nameKana": 'みなぎ',
    "nameEn": 'Minagi',
    "lat": 34.720094,
    "lng": 133.654363,
    "transfers": [],
    "address": '岡山県総社市美袋1924-2',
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
    "id": "JRV-07",
    "lineId": "jr_hakubi",
    "number": 7,
    "name": "備中広瀬",
    "nameKana": 'びっちゅうひろせ',
    "nameEn": 'Bitchu-Hirose',
    "lat": 34.758467,
    "lng": 133.606882,
    "transfers": [],
    "address": '岡山県高梁市松山236-2',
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
    "id": "JRV-08",
    "lineId": "jr_hakubi",
    "number": 8,
    "name": "備中高梁",
    "nameKana": 'びっちゅうたかはし',
    "nameEn": 'Bitchu-Takahashi',
    "lat": 34.78858,
    "lng": 133.616464,
    "transfers": [],
    "address": '岡山県高梁市旭町1317-2',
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
    "id": "JRV-09",
    "lineId": "jr_hakubi",
    "number": 9,
    "name": "木野山",
    "nameKana": 'きのやま',
    "nameEn": 'Kinoyama',
    "lat": 34.82565,
    "lng": 133.614387,
    "transfers": [],
    "address": '岡山県高梁市津川町今津881-2',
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
    "id": "JRV-10",
    "lineId": "jr_hakubi",
    "number": 10,
    "name": "備中川面",
    "nameKana": 'びっちゅうかわも',
    "nameEn": 'Bitchū-Kawamo',
    "lat": 34.850087,
    "lng": 133.588615,
    "transfers": [],
    "address": '岡山県高梁市川面町2734-2',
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
    "id": "JRV-11",
    "lineId": "jr_hakubi",
    "number": 11,
    "name": "方谷",
    "nameKana": 'ほうこく',
    "nameEn": 'Hokoku',
    "lat": 34.876752,
    "lng": 133.55666,
    "transfers": [],
    "address": '岡山県高梁市中井町西方9194',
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
    "id": "JRV-12",
    "lineId": "jr_hakubi",
    "number": 12,
    "name": "井倉",
    "nameKana": 'いくら',
    "nameEn": 'Ikura',
    "lat": 34.93168,
    "lng": 133.514786,
    "transfers": [],
    "address": '岡山県新見市井倉706-4',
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
    "id": "JRV-13",
    "lineId": "jr_hakubi",
    "number": 13,
    "name": "石蟹",
    "nameKana": 'いしが',
    "nameEn": 'Ishiga',
    "lat": 34.954966,
    "lng": 133.479504,
    "transfers": [],
    "address": '岡山県新見市石蟹90-7',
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
    "id": "JRV-14",
    "lineId": "jr_hakubi",
    "number": 14,
    "name": "新見",
    "nameKana": 'にいみ',
    "nameEn": 'Niimi',
    "lat": 34.987137,
    "lng": 133.456697,
    "transfers": [
      "JR姫新線（上月～新見）",
      "JR芸備線"
    ],
    "address": '岡山県新見市西方471',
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
    "id": "JRV-15",
    "lineId": "jr_hakubi",
    "number": 15,
    "name": "布原",
    "nameKana": 'ぬのはら',
    "nameEn": 'Nunohara',
    "lat": 34.987612,
    "lng": 133.421411,
    "transfers": [],
    "address": '岡山県新見市西方3701-7',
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
    "id": "JRV-16",
    "lineId": "jr_hakubi",
    "number": 16,
    "name": "備中神代",
    "nameKana": 'びっちゅうこうじろ',
    "nameEn": 'Bitchū-Kōjiro',
    "lat": 34.994496,
    "lng": 133.400683,
    "transfers": [
      "JR芸備線"
    ],
    "address": '岡山県新見市西方3899-1',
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
    "id": "JRV-17",
    "lineId": "jr_hakubi",
    "number": 17,
    "name": "足立",
    "nameKana": 'あしだち',
    "nameEn": 'Ashidachi',
    "lat": 35.038859,
    "lng": 133.383614,
    "transfers": [],
    "address": '岡山県新見市神郷油野1333-5',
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
    "id": "JRV-18",
    "lineId": "jr_hakubi",
    "number": 18,
    "name": "新郷",
    "nameKana": 'にいざと',
    "nameEn": 'Niizato',
    "lat": 35.082531,
    "lng": 133.367777,
    "transfers": [],
    "address": '岡山県新見市神郷釜村',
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
    "id": "JRV-19",
    "lineId": "jr_hakubi",
    "number": 19,
    "name": "上石見",
    "nameKana": 'かみいわみ',
    "nameEn": 'Kamiiwami',
    "lat": 35.112524,
    "lng": 133.35129,
    "transfers": [],
    "address": '鳥取県日野郡日南町中石見23-5',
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
    "id": "JRV-20",
    "lineId": "jr_hakubi",
    "number": 20,
    "name": "生山",
    "nameKana": 'しょうやま',
    "nameEn": 'Shōyama',
    "lat": 35.171042,
    "lng": 133.322001,
    "transfers": [],
    "address": '鳥取県日野郡日南町生山153-2',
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
    "id": "JRV-21",
    "lineId": "jr_hakubi",
    "number": 21,
    "name": "上菅",
    "nameKana": 'かみすげ',
    "nameEn": 'Kamisuge',
    "lat": 35.193783,
    "lng": 133.341574,
    "transfers": [],
    "address": '鳥取県日野郡日野町上菅714',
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
    "id": "JRV-22",
    "lineId": "jr_hakubi",
    "number": 22,
    "name": "黒坂",
    "nameKana": 'くろさか',
    "nameEn": 'Kurosaka',
    "lat": 35.207049,
    "lng": 133.38362,
    "transfers": [],
    "address": '鳥取県日野郡日野町黒坂1573',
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
    "id": "JRV-23",
    "lineId": "jr_hakubi",
    "number": 23,
    "name": "根雨",
    "nameKana": 'ねう',
    "nameEn": 'Neu',
    "lat": 35.241594,
    "lng": 133.442073,
    "transfers": [],
    "address": '鳥取県日野郡日野町根雨134-1',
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
    "id": "JRV-24",
    "lineId": "jr_hakubi",
    "number": 24,
    "name": "武庫",
    "nameKana": 'むこ',
    "nameEn": 'Muko',
    "lat": 35.26757,
    "lng": 133.476529,
    "transfers": [],
    "address": '鳥取県日野郡江府町大字武庫445',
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
    "id": "JRV-25",
    "lineId": "jr_hakubi",
    "number": 25,
    "name": "江尾",
    "nameKana": 'えび',
    "nameEn": 'Ebi',
    "lat": 35.283299,
    "lng": 133.484921,
    "transfers": [],
    "address": '鳥取県日野郡江府町大字江尾2076-4',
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
    "id": "JRV-26",
    "lineId": "jr_hakubi",
    "number": 26,
    "name": "伯耆溝口",
    "nameKana": 'ほうきみぞぐち',
    "nameEn": 'Hoki-Mizoguchi',
    "lat": 35.348199,
    "lng": 133.435366,
    "transfers": [],
    "address": '鳥取県西伯郡伯耆町溝口707-2',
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
    "id": "JRV-27",
    "lineId": "jr_hakubi",
    "number": 27,
    "name": "岸本",
    "nameKana": 'きしもと',
    "nameEn": 'Kishimoto',
    "lat": 35.387417,
    "lng": 133.409662,
    "transfers": [],
    "address": '鳥取県西伯郡伯耆町押口92-2',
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
    "id": "JRV-28",
    "lineId": "jr_hakubi",
    "number": 28,
    "name": "伯耆大山",
    "nameKana": 'ほうきだいせん',
    "nameEn": 'Hōki-Daisen',
    "lat": 35.429682,
    "lng": 133.383608,
    "transfers": [
      "JR山陰本線（鳥取～米子）"
    ],
    "address": '鳥取県米子市蚊屋237',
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
