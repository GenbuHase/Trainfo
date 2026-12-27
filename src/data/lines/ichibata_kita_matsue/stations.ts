import type { Station } from '../../../types';

export const ICHIBATA_KITA_MATSUE_STATIONS: Station[] = [
  {
    "id": "IBK-01",
    "lineId": "ichibata_kita_matsue",
    "number": 1,
    "name": "電鉄出雲市",
    "nameKana": 'でんてついずもし',
    "nameEn": 'Dentetsu-Izumoshi',
    "lat": 35.361211,
    "lng": 132.758434,
    "transfers": [
      "JR山陰本線（米子～出雲市）",
      "JR山陰本線（出雲市～益田）"
    ],
    "address": '島根県出雲市駅北町10-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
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
    "id": "IBK-02",
    "lineId": "ichibata_kita_matsue",
    "number": 2,
    "name": "出雲科学館パークタウン前",
    "nameKana": 'いずもかがくかんぱーくたうんまえ',
    "nameEn": 'Izumo Science Center-Parktown',
    "lat": 35.362824,
    "lng": 132.766135,
    "transfers": [],
    "address": '島根県出雲市今市町1904-11',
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
    "id": "IBK-03",
    "lineId": "ichibata_kita_matsue",
    "number": 3,
    "name": "大津町",
    "nameKana": 'おおつまち',
    "nameEn": 'Ozu',
    "lat": 35.369213,
    "lng": 132.77437,
    "transfers": [],
    "address": '島根県出雲市大津町1398-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "limited_exp"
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
    "id": "IBK-04",
    "lineId": "ichibata_kita_matsue",
    "number": 4,
    "name": "武志",
    "nameKana": 'たけし',
    "nameEn": 'Takeshi',
    "lat": 35.388139,
    "lng": 132.773284,
    "transfers": [],
    "address": '島根県出雲市武志町42-2',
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
    "id": "IBK-05",
    "lineId": "ichibata_kita_matsue",
    "number": 5,
    "name": "川跡",
    "nameKana": 'かわと',
    "nameEn": 'Kawato',
    "lat": 35.395084,
    "lng": 132.776252,
    "transfers": [
      "一畑電車大社線"
    ],
    "address": '島根県出雲市武志町1077-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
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
    "id": "IBK-06",
    "lineId": "ichibata_kita_matsue",
    "number": 6,
    "name": "大寺",
    "nameKana": 'おおてら',
    "nameEn": 'Otera',
    "lat": 35.40428,
    "lng": 132.787158,
    "transfers": [],
    "address": '島根県出雲市東林木町302-5',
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
    "id": "IBK-07",
    "lineId": "ichibata_kita_matsue",
    "number": 7,
    "name": "美談",
    "nameKana": 'みだみ',
    "nameEn": 'Midami',
    "lat": 35.412652,
    "lng": 132.79817,
    "transfers": [],
    "address": '島根県出雲市美談町514-6',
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
    "id": "IBK-08",
    "lineId": "ichibata_kita_matsue",
    "number": 8,
    "name": "旅伏",
    "nameKana": 'たぶし',
    "nameEn": 'Tabushi',
    "lat": 35.421405,
    "lng": 132.807153,
    "transfers": [],
    "address": '島根県出雲市西代町585-6',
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
    "id": "IBK-09",
    "lineId": "ichibata_kita_matsue",
    "number": 9,
    "name": "雲州平田",
    "nameKana": 'うんしゅうひらた',
    "nameEn": 'Unshu-Hirata',
    "lat": 35.432206,
    "lng": 132.82368,
    "transfers": [],
    "address": '島根県出雲市平田町2226',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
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
    "id": "IBK-10",
    "lineId": "ichibata_kita_matsue",
    "number": 10,
    "name": "布崎",
    "nameKana": 'ぬのざき',
    "nameEn": 'Nunozaki',
    "lat": 35.450249,
    "lng": 132.854825,
    "transfers": [],
    "address": '島根県出雲市園町1295-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBK-11",
    "lineId": "ichibata_kita_matsue",
    "number": 11,
    "name": "湖遊館新駅",
    "nameKana": 'こゆうかんしんえき',
    "nameEn": 'Koyukanshin-Eki',
    "lat": 35.452476,
    "lng": 132.861817,
    "transfers": [],
    "address": '島根県出雲市園町1336-1',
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
    "id": "IBK-12",
    "lineId": "ichibata_kita_matsue",
    "number": 12,
    "name": "園",
    "nameKana": 'その',
    "nameEn": 'Sono',
    "lat": 35.456354,
    "lng": 132.868379,
    "transfers": [],
    "address": '島根県出雲市園町168-5',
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
    "id": "IBK-13",
    "lineId": "ichibata_kita_matsue",
    "number": 13,
    "name": "一畑口",
    "nameKana": 'いちばたぐち',
    "nameEn": 'Ichibataguchi',
    "lat": 35.464658,
    "lng": 132.882843,
    "transfers": [],
    "address": '島根県出雲市小境町375-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
      "limited_exp"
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
    "id": "IBK-14",
    "lineId": "ichibata_kita_matsue",
    "number": 14,
    "name": "伊野灘",
    "nameKana": 'いのなだ',
    "nameEn": 'Inonada',
    "lat": 35.461228,
    "lng": 132.900767,
    "transfers": [],
    "address": '島根県出雲市美野町523-4',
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
    "id": "IBK-15",
    "lineId": "ichibata_kita_matsue",
    "number": 15,
    "name": "津ノ森",
    "nameKana": 'つのもり',
    "nameEn": 'Tsunomori',
    "lat": 35.466311,
    "lng": 132.918698,
    "transfers": [],
    "address": '島根県松江市大野町117-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBK-16",
    "lineId": "ichibata_kita_matsue",
    "number": 16,
    "name": "高ノ宮",
    "nameKana": 'たかのみや',
    "nameEn": 'Takanomiya',
    "lat": 35.471865,
    "lng": 132.93053,
    "transfers": [],
    "address": '島根県松江市大垣町1145-5',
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
    "id": "IBK-17",
    "lineId": "ichibata_kita_matsue",
    "number": 17,
    "name": "松江フォーゲルパーク",
    "nameKana": 'まつえふぉーげるぱーく',
    "nameEn": 'Matsue Vogel Park',
    "lat": 35.474907,
    "lng": 132.943717,
    "transfers": [],
    "address": '島根県松江市大垣町28-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBK-18",
    "lineId": "ichibata_kita_matsue",
    "number": 18,
    "name": "秋鹿町",
    "nameKana": 'あいかまち',
    "nameEn": 'Aikamachi',
    "lat": 35.477088,
    "lng": 132.956461,
    "transfers": [],
    "address": '島根県松江市秋鹿町3342-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBK-19",
    "lineId": "ichibata_kita_matsue",
    "number": 19,
    "name": "長江",
    "nameKana": 'ながえ',
    "nameEn": 'Nagae',
    "lat": 35.480027,
    "lng": 132.97393,
    "transfers": [],
    "address": '島根県松江市東長江町45-11',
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
    "id": "IBK-20",
    "lineId": "ichibata_kita_matsue",
    "number": 20,
    "name": "朝日ヶ丘",
    "nameKana": 'あさひがおか',
    "nameEn": 'Asahigaoka',
    "lat": 35.480941,
    "lng": 132.987616,
    "transfers": [],
    "address": '島根県松江市古曽志町1620-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBK-21",
    "lineId": "ichibata_kita_matsue",
    "number": 21,
    "name": "松江イングリッシュガーデン前",
    "nameKana": 'まつえいんぐりっしゅがーでんまえ',
    "nameEn": 'Matsue English Garden-Mae',
    "lat": 35.477407,
    "lng": 133.00384,
    "transfers": [],
    "address": '島根県松江市西浜佐陀町264-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "IBK-22",
    "lineId": "ichibata_kita_matsue",
    "number": 22,
    "name": "松江しんじ湖温泉",
    "nameKana": 'まつえしんじこおんせん',
    "nameEn": 'Matsue-Shinjiko-Onsen',
    "lat": 35.467316,
    "lng": 133.045914,
    "transfers": [],
    "address": '島根県松江市中原町30-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "express",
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
