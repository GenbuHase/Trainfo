import type { Station } from '../../../types';

export const HOKUTETSU_ISHIKAWA_STATIONS: Station[] = [
  {
    "id": "HTI-01",
    "lineId": "hokutetsu_ishikawa",
    "number": 1,
    "name": "野町",
    "nameKana": 'のまち',
    "nameEn": 'Nomachi',
    "lat": 36.553852,
    "lng": 136.644356,
    "transfers": [],
    "address": '石川県金沢市野町5丁目59-1',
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
    "id": "HTI-02",
    "lineId": "hokutetsu_ishikawa",
    "number": 2,
    "name": "西泉",
    "nameKana": 'にしいずみ',
    "nameEn": 'Nishi-izumi',
    "lat": 36.553449,
    "lng": 136.63347,
    "transfers": [],
    "address": '石川県金沢市泉本町7丁目11-1',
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
    "id": "HTI-03",
    "lineId": "hokutetsu_ishikawa",
    "number": 3,
    "name": "新西金沢",
    "nameKana": 'しんにしかなざわ',
    "nameEn": 'Shin Nishi Kanazawa',
    "lat": 36.553064,
    "lng": 136.622809,
    "transfers": [
      "IRいしかわ鉄道線"
    ],
    "address": '石川県金沢市米泉町7丁目23',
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
    "id": "HTI-04",
    "lineId": "hokutetsu_ishikawa",
    "number": 4,
    "name": "押野",
    "nameKana": 'おしの',
    "nameEn": 'Oshino',
    "lat": 36.542489,
    "lng": 136.62206,
    "transfers": [],
    "address": '石川県野々市市押野5丁目394',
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
    "id": "HTI-05",
    "lineId": "hokutetsu_ishikawa",
    "number": 5,
    "name": "野々市",
    "nameKana": 'ののいち',
    "nameEn": 'Nonoichi',
    "lat": 36.536491,
    "lng": 136.620939,
    "transfers": [],
    "address": '石川県野々市市本町1丁目74-2',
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
    "id": "HTI-06",
    "lineId": "hokutetsu_ishikawa",
    "number": 6,
    "name": "野々市工大前",
    "nameKana": 'ののいちこうだいまえ',
    "nameEn": 'Nonoichi Kodaimae',
    "lat": 36.532593,
    "lng": 136.621828,
    "transfers": [],
    "address": '石川県野々市市本町2丁目307',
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
    "id": "HTI-07",
    "lineId": "hokutetsu_ishikawa",
    "number": 7,
    "name": "馬替",
    "nameKana": 'まがえ',
    "nameEn": 'Magae',
    "lat": 36.523033,
    "lng": 136.62067,
    "transfers": [],
    "address": '石川県金沢市馬替3丁目300',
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
    "id": "HTI-08",
    "lineId": "hokutetsu_ishikawa",
    "number": 8,
    "name": "額住宅前",
    "nameKana": 'ぬかじゅうたくまえ',
    "nameEn": 'Nukajutakumae',
    "lat": 36.518594,
    "lng": 136.618884,
    "transfers": [],
    "address": '石川県金沢市額新町1丁目20',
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
    "id": "HTI-09",
    "lineId": "hokutetsu_ishikawa",
    "number": 9,
    "name": "乙丸",
    "nameKana": 'おとまる',
    "nameEn": 'Otomaru',
    "lat": 36.511936,
    "lng": 136.617681,
    "transfers": [],
    "address": '石川県金沢市額乙丸町ハ210',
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
    "id": "HTI-10",
    "lineId": "hokutetsu_ishikawa",
    "number": 10,
    "name": "四十万",
    "nameKana": 'しじま',
    "nameEn": 'Shijima',
    "lat": 36.498863,
    "lng": 136.615691,
    "transfers": [],
    "address": '石川県金沢市四十万4丁目286',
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
    "id": "HTI-11",
    "lineId": "hokutetsu_ishikawa",
    "number": 11,
    "name": "陽羽里",
    "nameKana": 'ひばり',
    "nameEn": 'Hibari',
    "lat": 36.493702,
    "lng": 136.614905,
    "transfers": [],
    "address": '石川県白山市曽谷町ヲ40',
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
    "id": "HTI-12",
    "lineId": "hokutetsu_ishikawa",
    "number": 12,
    "name": "曽谷",
    "nameKana": 'そだに',
    "nameEn": 'Sodani',
    "lat": 36.490017,
    "lng": 136.614351,
    "transfers": [],
    "address": '石川県白山市曽谷町ヲ33-2',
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
    "id": "HTI-13",
    "lineId": "hokutetsu_ishikawa",
    "number": 13,
    "name": "道法寺",
    "nameKana": 'どうほうじ',
    "nameEn": 'Douhouji',
    "lat": 36.484248,
    "lng": 136.613493,
    "transfers": [],
    "address": '石川県白山市道法寺町ホ70-2',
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
    "id": "HTI-14",
    "lineId": "hokutetsu_ishikawa",
    "number": 14,
    "name": "井口",
    "nameKana": 'いのくち',
    "nameEn": 'Inokuchi',
    "lat": 36.476702,
    "lng": 136.612326,
    "transfers": [],
    "address": '石川県白山市明光1丁目85',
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
    "id": "HTI-15",
    "lineId": "hokutetsu_ishikawa",
    "number": 15,
    "name": "小柳",
    "nameKana": 'おやなぎ',
    "nameEn": 'Oyanagi',
    "lat": 36.470968,
    "lng": 136.611468,
    "transfers": [],
    "address": '石川県白山市小柳町イ41-3',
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
    "id": "HTI-16",
    "lineId": "hokutetsu_ishikawa",
    "number": 16,
    "name": "日御子",
    "nameKana": 'ひのみこ',
    "nameEn": 'Hinomiko',
    "lat": 36.464948,
    "lng": 136.615079,
    "transfers": [],
    "address": '石川県白山市日御子町ホ68-2',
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
    "id": "HTI-17",
    "lineId": "hokutetsu_ishikawa",
    "number": 17,
    "name": "鶴来",
    "nameKana": 'つるぎ',
    "nameEn": 'Tsurugi',
    "lat": 36.452192,
    "lng": 136.623905,
    "transfers": [],
    "address": '石川県白山市鶴来本町4丁目ニ50-3',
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
