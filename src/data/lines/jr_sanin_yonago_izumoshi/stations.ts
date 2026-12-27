import type { Station } from '../../../types';

export const JR_SANIN_YONAGO_IZUMOSHI_STATIONS: Station[] = [
  {
    "id": "JRSN3-01",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 1,
    "name": "米子",
    "nameKana": 'よなご',
    "nameEn": 'Yonago',
    "lat": 35.423333,
    "lng": 133.336731,
    "transfers": [
      "JR山陰本線（鳥取～米子）",
      "JR境線",
      "JR伯備線"
    ],
    "address": '鳥取県米子市弥生町2番地',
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
    "id": "JRSN3-02",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 2,
    "name": "安来",
    "nameKana": 'やすぎ',
    "nameEn": 'Yasugi',
    "lat": 35.428083,
    "lng": 133.259253,
    "transfers": [],
    "address": '島根県安来市安来町2136',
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
    "id": "JRSN3-03",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 3,
    "name": "荒島",
    "nameKana": 'あらしま',
    "nameEn": 'Arashima',
    "lat": 35.431749,
    "lng": 133.207518,
    "transfers": [],
    "address": '島根県安来市荒島町1806',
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
    "id": "JRSN3-04",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 4,
    "name": "揖屋",
    "nameKana": 'いや',
    "nameEn": 'Iya',
    "lat": 35.427885,
    "lng": 133.149413,
    "transfers": [],
    "address": '島根県松江市東出雲町揖屋804',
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
    "id": "JRSN3-05",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 5,
    "name": "東松江",
    "nameKana": 'ひがしまつえ',
    "nameEn": 'Higashi-Matsue',
    "lat": 35.445465,
    "lng": 133.128454,
    "transfers": [],
    "address": '島根県松江市八幡町821-2',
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
    "id": "JRSN3-06",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 6,
    "name": "松江",
    "nameKana": 'まつえ',
    "nameEn": 'Matsue',
    "lat": 35.463996,
    "lng": 133.063874,
    "transfers": [],
    "address": '島根県松江市朝日町472-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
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
    "id": "JRSN3-07",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 7,
    "name": "乃木",
    "nameKana": 'のぎ',
    "nameEn": 'Nogi',
    "lat": 35.445906,
    "lng": 133.048588,
    "transfers": [],
    "address": '島根県松江市浜乃木2丁目15-15',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "JRSN3-08",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 8,
    "name": "玉造温泉",
    "nameKana": 'たまつくりおんせん',
    "nameEn": 'Tamatsukuri-Onsen',
    "lat": 35.430788,
    "lng": 133.012228,
    "transfers": [],
    "address": '島根県松江市玉湯町湯町976',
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
    "id": "JRSN3-09",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 9,
    "name": "来待",
    "nameKana": 'きまち',
    "nameEn": 'Kimachi',
    "lat": 35.420681,
    "lng": 132.951713,
    "transfers": [],
    "address": '島根県松江市宍道町東来待1053',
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
    "id": "JRSN3-10",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 10,
    "name": "宍道",
    "nameKana": 'しんじ',
    "nameEn": 'Shinji',
    "lat": 35.406768,
    "lng": 132.908852,
    "transfers": [
      "JR木次線"
    ],
    "address": '島根県松江市宍道町宍道908',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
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
    "id": "JRSN3-11",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 11,
    "name": "荘原",
    "nameKana": 'しょうばら',
    "nameEn": 'Shōbara',
    "lat": 35.393551,
    "lng": 132.868095,
    "transfers": [],
    "address": '島根県出雲市斐川町学頭826-2',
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
    "id": "JRSN3-12",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 12,
    "name": "直江",
    "nameKana": 'なおえ',
    "nameEn": 'Naoe',
    "lat": 35.383403,
    "lng": 132.80736,
    "transfers": [],
    "address": '島根県出雲市斐川町上直江1100',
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
    "id": "JRSN3-13",
    "lineId": "jr_sanin_yonago_izumoshi",
    "number": 13,
    "name": "出雲市",
    "nameKana": 'いずもし',
    "nameEn": 'Izumoshi',
    "lat": 35.360743,
    "lng": 132.756665,
    "transfers": [
      "JR山陰本線（出雲市～益田）",
      "一畑電車北松江線"
    ],
    "address": '島根県出雲市駅北町11',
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
