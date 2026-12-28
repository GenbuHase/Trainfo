import type { Station } from '../../../types';

export const CHIZU_EXPRESS_STATIONS: Station[] = [
  {
    "id": "CHZ-01",
    "lineId": "chizu_express",
    "number": 1,
    "name": "上郡",
    "nameKana": 'かみごおり',
    "nameEn": 'Kamigori',
    "lat": 34.866118,
    "lng": 134.353592,
    "transfers": [
      "JR山陽本線（姫路～上郡）",
      "JR山陽本線（上郡～岡山）"
    ],
    "address": '兵庫県上郡町竹万',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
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
    "id": "CHZ-02",
    "lineId": "chizu_express",
    "number": 2,
    "name": "苔縄",
    "nameKana": 'こけなわ',
    "nameEn": 'Kokenawa',
    "lat": 34.896354,
    "lng": 134.35381,
    "transfers": [],
    "address": '兵庫県赤穂郡上郡町苔縄554-2',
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
    "id": "CHZ-03",
    "lineId": "chizu_express",
    "number": 3,
    "name": "河野原円心",
    "nameKana": 'こうのはらえんしん',
    "nameEn": 'Kōnohara-Enshin',
    "lat": 34.918877,
    "lng": 134.352635,
    "transfers": [],
    "address": '兵庫県赤穂郡上郡町河野原289-3',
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
    "id": "CHZ-04",
    "lineId": "chizu_express",
    "number": 4,
    "name": "久崎",
    "nameKana": 'くざき',
    "nameEn": 'Kuzaki',
    "lat": 34.961307,
    "lng": 134.344236,
    "transfers": [],
    "address": '兵庫県佐用郡佐用町久崎104-2',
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
    "id": "CHZ-05",
    "lineId": "chizu_express",
    "number": 5,
    "name": "佐用",
    "nameKana": 'さよ',
    "nameEn": 'Sayo',
    "lat": 35.003974,
    "lng": 134.356788,
    "transfers": [
      "JR姫新線"
    ],
    "address": '兵庫県佐用町佐用',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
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
    "id": "CHZ-06",
    "lineId": "chizu_express",
    "number": 6,
    "name": "平福",
    "nameKana": 'ひらふく',
    "nameEn": 'Hirafuku',
    "lat": 35.043699,
    "lng": 134.371867,
    "transfers": [],
    "address": '兵庫県佐用郡佐用町平福382-3',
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
    "id": "CHZ-07",
    "lineId": "chizu_express",
    "number": 7,
    "name": "石井",
    "nameKana": 'いしい',
    "nameEn": 'Ishii',
    "lat": 35.081582,
    "lng": 134.357875,
    "transfers": [],
    "address": '兵庫県佐用郡佐用町下石井1918-2',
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
    "id": "CHZ-08",
    "lineId": "chizu_express",
    "number": 8,
    "name": "宮本武蔵",
    "nameKana": 'みやもとむさし',
    "nameEn": 'Miyamotomusashi',
    "lat": 35.101652,
    "lng": 134.330467,
    "transfers": [],
    "address": '岡山県美作市今岡',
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
    "id": "CHZ-09",
    "lineId": "chizu_express",
    "number": 9,
    "name": "大原",
    "nameKana": 'おおはら',
    "nameEn": 'Ōhara',
    "lat": 35.123914,
    "lng": 134.327855,
    "transfers": [],
    "address": '岡山県美作市古町1494-24',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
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
    "id": "CHZ-10",
    "lineId": "chizu_express",
    "number": 10,
    "name": "西粟倉",
    "nameKana": 'にしあわくら',
    "nameEn": 'Nishi-Awakura',
    "lat": 35.160794,
    "lng": 134.33589,
    "transfers": [],
    "address": '岡山県英田郡西粟倉村長尾',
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
    "id": "CHZ-11",
    "lineId": "chizu_express",
    "number": 11,
    "name": "あわくら温泉",
    "nameKana": 'あわくらおんせん',
    "nameEn": 'Awakura Onsen',
    "lat": 35.188693,
    "lng": 134.336833,
    "transfers": [],
    "address": '岡山県英田郡西粟倉村大字影石612-8',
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
    "id": "CHZ-12",
    "lineId": "chizu_express",
    "number": 12,
    "name": "山郷",
    "nameKana": 'やまさと',
    "nameEn": 'Yamasato',
    "lat": 35.232341,
    "lng": 134.289172,
    "transfers": [],
    "address": '鳥取県八頭郡智頭町西谷',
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
    "id": "CHZ-13",
    "lineId": "chizu_express",
    "number": 13,
    "name": "恋山形",
    "nameKana": 'こいやまがた',
    "nameEn": 'Koi-Yamagata',
    "lat": 35.256,
    "lng": 134.279021,
    "transfers": [],
    "address": '鳥取県八頭郡智頭町大内159-3',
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
    "id": "CHZ-14",
    "lineId": "chizu_express",
    "number": 14,
    "name": "智頭",
    "nameKana": 'ちず',
    "nameEn": 'Chizu',
    "lat": 35.265147,
    "lng": 134.225557,
    "transfers": [
      "JR因美線"
    ],
    "address": '鳥取県八頭郡智頭町大字智頭1862-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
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
  }
];
