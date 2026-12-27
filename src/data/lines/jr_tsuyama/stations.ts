import type { Station } from '../../../types';

export const JR_TSUYAMA_STATIONS: Station[] = [
  {
    "id": "JRT-01",
    "lineId": "jr_tsuyama",
    "number": 1,
    "name": "岡山",
    "nameKana": 'おかやま',
    "nameEn": 'Okayama',
    "lat": 34.666893,
    "lng": 133.917908,
    "transfers": [
      "JR山陽新幹線",
      "JR山陽本線（上郡～岡山）",
      "JR山陽本線（岡山～糸崎）",
      "JR宇野線",
      "JR吉備線（桃太郎線）"
    ],
    "address": '岡山県岡山市北区駅元町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "JRT-02",
    "lineId": "jr_tsuyama",
    "number": 2,
    "name": "法界院",
    "nameKana": 'ほうかいいん',
    "nameEn": 'Hōkaiin',
    "lat": 34.684753,
    "lng": 133.927521,
    "transfers": [],
    "address": '岡山県岡山市北区学南町3丁目11-2',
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
    "id": "JRT-03",
    "lineId": "jr_tsuyama",
    "number": 3,
    "name": "備前原",
    "nameKana": 'びぜんはら',
    "nameEn": 'Bizen-Hara',
    "lat": 34.704958,
    "lng": 133.944912,
    "transfers": [],
    "address": '岡山県岡山市北区原',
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
    "id": "JRT-04",
    "lineId": "jr_tsuyama",
    "number": 4,
    "name": "玉柏",
    "nameKana": 'たまがし',
    "nameEn": 'Tamagashi',
    "lat": 34.716876,
    "lng": 133.96434,
    "transfers": [],
    "address": '岡山県岡山市北区玉柏1325-3',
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
    "id": "JRT-05",
    "lineId": "jr_tsuyama",
    "number": 5,
    "name": "牧山",
    "nameKana": 'まきやま',
    "nameEn": 'Makiyama',
    "lat": 34.741267,
    "lng": 133.96046,
    "transfers": [],
    "address": '岡山県岡山市北区下牧516',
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
    "id": "JRT-06",
    "lineId": "jr_tsuyama",
    "number": 6,
    "name": "野々口",
    "nameKana": 'ののくち',
    "nameEn": 'Nonokuchi',
    "lat": 34.771441,
    "lng": 133.932402,
    "transfers": [],
    "address": '岡山県岡山市北区御津野々口1135',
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
    "id": "JRT-07",
    "lineId": "jr_tsuyama",
    "number": 7,
    "name": "金川",
    "nameKana": 'かながわ',
    "nameEn": 'Kanagawa',
    "lat": 34.792144,
    "lng": 133.933715,
    "transfers": [],
    "address": '岡山県岡山市北区御津金川300',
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
    "id": "JRT-08",
    "lineId": "jr_tsuyama",
    "number": 8,
    "name": "建部",
    "nameKana": 'たけべ',
    "nameEn": 'Takebe',
    "lat": 34.842285,
    "lng": 133.899181,
    "transfers": [],
    "address": '岡山県岡山市北区建部町中田407-11',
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
    "id": "JRT-09",
    "lineId": "jr_tsuyama",
    "number": 9,
    "name": "福渡",
    "nameKana": 'ふくわたり',
    "nameEn": 'Fukuwatari',
    "lat": 34.870431,
    "lng": 133.90396,
    "transfers": [],
    "address": '岡山県岡山市北区建部町福渡518',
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
    "id": "JRT-10",
    "lineId": "jr_tsuyama",
    "number": 10,
    "name": "神目",
    "nameKana": 'こうめ',
    "nameEn": 'Kome',
    "lat": 34.896194,
    "lng": 133.935265,
    "transfers": [],
    "address": '岡山県久米郡久米南町神目中820-3',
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
    "id": "JRT-11",
    "lineId": "jr_tsuyama",
    "number": 11,
    "name": "弓削",
    "nameKana": 'ゆげ',
    "nameEn": 'Yuge',
    "lat": 34.925575,
    "lng": 133.957789,
    "transfers": [],
    "address": '岡山県久米郡久米南町下弓削366-2',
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
    "id": "JRT-12",
    "lineId": "jr_tsuyama",
    "number": 12,
    "name": "誕生寺",
    "nameKana": 'たんじょうじ',
    "nameEn": 'Tanjoji',
    "lat": 34.951464,
    "lng": 133.959362,
    "transfers": [],
    "address": '岡山県久米郡久米南町里方',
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
    "id": "JRT-13",
    "lineId": "jr_tsuyama",
    "number": 13,
    "name": "小原",
    "nameKana": 'おばら',
    "nameEn": 'Obara',
    "lat": 34.968551,
    "lng": 133.962039,
    "transfers": [],
    "address": '岡山県久米郡美咲町小原444-3',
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
    "id": "JRT-14",
    "lineId": "jr_tsuyama",
    "number": 14,
    "name": "亀甲",
    "nameKana": 'かめのこう',
    "nameEn": 'Kamenoko',
    "lat": 34.998796,
    "lng": 133.959126,
    "transfers": [],
    "address": '岡山県久米郡美咲町原田1748-5',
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
    "id": "JRT-15",
    "lineId": "jr_tsuyama",
    "number": 15,
    "name": "佐良山",
    "nameKana": 'さらやま',
    "nameEn": 'Sarayama',
    "lat": 35.032102,
    "lng": 133.960878,
    "transfers": [],
    "address": '岡山県津山市高尾',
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
    "id": "JRT-16",
    "lineId": "jr_tsuyama",
    "number": 16,
    "name": "津山口",
    "nameKana": 'つやまぐち',
    "nameEn": 'Tsuyamaguchi',
    "lat": 35.054562,
    "lng": 133.982878,
    "transfers": [],
    "address": '岡山県津山市津山口201-3',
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
    "id": "JRT-17",
    "lineId": "jr_tsuyama",
    "number": 17,
    "name": "津山",
    "nameKana": 'つやま',
    "nameEn": 'Tsuyama',
    "lat": 35.05439,
    "lng": 134.003232,
    "transfers": [
      "JR姫新線（上月～新見）",
      "JR因美線"
    ],
    "address": '岡山県津山市大谷178',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
