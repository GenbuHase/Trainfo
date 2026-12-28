import type { Station } from '../../../types';

export const TARUMI_STATIONS: Station[] = [
  {
    "id": "TRM-01",
    "lineId": "tarumi",
    "number": 1,
    "name": "大垣",
    "nameKana": 'おおがき',
    "nameEn": 'Ogaki',
    "lat": 35.367131,
    "lng": 136.61781,
    "transfers": [
      "JR東海道本線（豊橋～米原）",
      "JR東海道本線（美濃赤坂線）",
      "養老鉄道養老線"
    ],
    "address": '岐阜県大垣市高屋町一丁目',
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
    "id": "TRM-02",
    "lineId": "tarumi",
    "number": 2,
    "name": "東大垣",
    "nameKana": 'ひがしおおがき',
    "nameEn": 'Higashi-Ōgaki',
    "lat": 35.375155,
    "lng": 136.64635,
    "transfers": [],
    "address": '岐阜県大垣市和合本町1丁目530',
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
    "id": "TRM-03",
    "lineId": "tarumi",
    "number": 3,
    "name": "横屋",
    "nameKana": 'よこや',
    "nameEn": 'Yokoya',
    "lat": 35.387433,
    "lng": 136.659583,
    "transfers": [],
    "address": '岐阜県瑞穂市横屋43-3',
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
    "id": "TRM-04",
    "lineId": "tarumi",
    "number": 4,
    "name": "十九条",
    "nameKana": 'じゅうくじょう',
    "nameEn": 'Jūkujō',
    "lat": 35.395845,
    "lng": 136.660948,
    "transfers": [],
    "address": '岐阜県瑞穂市十九条字河原56-1',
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
    "id": "TRM-05",
    "lineId": "tarumi",
    "number": 5,
    "name": "美江寺",
    "nameKana": 'みえじ',
    "nameEn": 'Mieji',
    "lat": 35.413671,
    "lng": 136.661526,
    "transfers": [],
    "address": '岐阜県瑞穂市美江寺511-3',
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
    "id": "TRM-06",
    "lineId": "tarumi",
    "number": 6,
    "name": "北方真桑",
    "nameKana": 'きたがたまくわ',
    "nameEn": 'Kitagata-Makuwa',
    "lat": 35.439469,
    "lng": 136.674249,
    "transfers": [],
    "address": '岐阜県本巣市上真桑1521-1',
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
    "id": "TRM-07",
    "lineId": "tarumi",
    "number": 7,
    "name": "モレラ岐阜",
    "nameKana": 'もれらぎふ',
    "nameEn": 'Morera-Gifu',
    "lat": 35.455538,
    "lng": 136.669692,
    "transfers": [],
    "address": '岐阜県本巣市早野175',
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
    "id": "TRM-08",
    "lineId": "tarumi",
    "number": 8,
    "name": "糸貫",
    "nameKana": 'いとぬき',
    "nameEn": 'Itonuki',
    "lat": 35.462641,
    "lng": 136.669741,
    "transfers": [],
    "address": '岐阜県本巣市見延534-2',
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
    "id": "TRM-09",
    "lineId": "tarumi",
    "number": 9,
    "name": "本巣",
    "nameKana": 'もとす',
    "nameEn": 'Motosu',
    "lat": 35.487529,
    "lng": 136.669917,
    "transfers": [],
    "address": '岐阜県本巣市曽井中島680-11',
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
    "id": "TRM-10",
    "lineId": "tarumi",
    "number": 10,
    "name": "織部",
    "nameKana": 'おりべ',
    "nameEn": 'Oribe',
    "lat": 35.498438,
    "lng": 136.667421,
    "transfers": [],
    "address": '岐阜県本巣市曽井中島680-3',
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
    "id": "TRM-11",
    "lineId": "tarumi",
    "number": 11,
    "name": "木知原",
    "nameKana": 'こちぼら',
    "nameEn": 'Kochibora',
    "lat": 35.517877,
    "lng": 136.649858,
    "transfers": [],
    "address": '岐阜県本巣市木知原453-3',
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
    "id": "TRM-12",
    "lineId": "tarumi",
    "number": 12,
    "name": "谷汲口",
    "nameKana": 'たにぐみぐち',
    "nameEn": 'Tanigumi-guchi',
    "lat": 35.527191,
    "lng": 136.642233,
    "transfers": [],
    "address": '岐阜県揖斐郡揖斐川町谷汲長瀬937-2',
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
    "id": "TRM-13",
    "lineId": "tarumi",
    "number": 13,
    "name": "神海",
    "nameKana": 'こうみ',
    "nameEn": 'Kōmi',
    "lat": 35.54221,
    "lng": 136.641755,
    "transfers": [],
    "address": '岐阜県本巣市神海1281-2',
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
    "id": "TRM-14",
    "lineId": "tarumi",
    "number": 14,
    "name": "高科",
    "nameKana": 'たかしな',
    "nameEn": 'Takashina',
    "lat": 35.555284,
    "lng": 136.640323,
    "transfers": [],
    "address": '岐阜県揖斐郡揖斐川町谷汲高科',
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
    "id": "TRM-15",
    "lineId": "tarumi",
    "number": 15,
    "name": "鍋原",
    "nameKana": 'なべら',
    "nameEn": 'Nabera',
    "lat": 35.566138,
    "lng": 136.636543,
    "transfers": [],
    "address": '岐阜県本巣市佐原654-4',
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
    "id": "TRM-16",
    "lineId": "tarumi",
    "number": 16,
    "name": "日当",
    "nameKana": 'ひなた',
    "nameEn": 'Hinata',
    "lat": 35.582683,
    "lng": 136.631346,
    "transfers": [],
    "address": '岐阜県本巣市日当1309-3',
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
    "id": "TRM-17",
    "lineId": "tarumi",
    "number": 17,
    "name": "高尾",
    "nameKana": 'たかお',
    "nameEn": 'Takao',
    "lat": 35.600964,
    "lng": 136.625743,
    "transfers": [],
    "address": '岐阜県本巣市根尾高尾1022-5',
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
    "id": "TRM-18",
    "lineId": "tarumi",
    "number": 18,
    "name": "水鳥",
    "nameKana": 'みどり',
    "nameEn": 'Midori',
    "lat": 35.6181,
    "lng": 136.620718,
    "transfers": [],
    "address": '岐阜県本巣市根尾水鳥521-2',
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
    "id": "TRM-19",
    "lineId": "tarumi",
    "number": 19,
    "name": "樽見",
    "nameKana": 'たるみ',
    "nameEn": 'Tarumi',
    "lat": 35.635683,
    "lng": 136.615233,
    "transfers": [],
    "address": '岐阜県本巣市根尾板所3-4',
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
