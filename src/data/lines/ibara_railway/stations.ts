import type { Station } from '../../../types';

export const IBARA_RAILWAY_STATIONS: Station[] = [
  {
    "id": "IBR-01",
    "lineId": "ibara_railway",
    "number": 1,
    "name": "総社",
    "nameKana": 'そうじゃ',
    "nameEn": 'Sōja',
    "lat": 34.673548,
    "lng": 133.737979,
    "transfers": [
      "JR伯備線",
      "JR吉備線（桃太郎線）"
    ],
    "address": '岡山県総社市駅前1丁目1-1',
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
    "id": "IBR-02",
    "lineId": "ibara_railway",
    "number": 2,
    "name": "清音",
    "nameKana": 'きよね',
    "nameEn": 'Kiyone',
    "lat": 34.6436,
    "lng": 133.73353,
    "transfers": [
      "JR伯備線"
    ],
    "address": '岡山県総社市清音上中島185-2',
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
    "id": "IBR-03",
    "lineId": "ibara_railway",
    "number": 3,
    "name": "川辺宿",
    "nameKana": 'かわべじゅく',
    "nameEn": 'Kawabejuku',
    "lat": 34.632372,
    "lng": 133.714803,
    "transfers": [],
    "address": '岡山県倉敷市真備町川辺2272-4',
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
    "id": "IBR-04",
    "lineId": "ibara_railway",
    "number": 4,
    "name": "吉備真備",
    "nameKana": 'きびのまきび',
    "nameEn": 'Kibinomakibi',
    "lat": 34.626758,
    "lng": 133.691901,
    "transfers": [],
    "address": '岡山県倉敷市真備町箭田1102-11',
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
    "id": "IBR-05",
    "lineId": "ibara_railway",
    "number": 5,
    "name": "備中呉妹",
    "nameKana": 'びっちゅうくれせ',
    "nameEn": 'Bitchu-Kurese',
    "lat": 34.621574,
    "lng": 133.66192,
    "transfers": [],
    "address": '岡山県倉敷市真備町尾崎1365-2',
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
    "id": "IBR-06",
    "lineId": "ibara_railway",
    "number": 6,
    "name": "三谷",
    "nameKana": 'みたに',
    "nameEn": 'Mitani',
    "lat": 34.616453,
    "lng": 133.619586,
    "transfers": [],
    "address": '岡山県小田郡矢掛町東三成1111',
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
    "id": "IBR-07",
    "lineId": "ibara_railway",
    "number": 7,
    "name": "矢掛",
    "nameKana": 'やかげ',
    "nameEn": 'Yakage',
    "lat": 34.629376,
    "lng": 133.589865,
    "transfers": [],
    "address": '岡山県小田郡矢掛町矢掛2247-2',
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
    "id": "IBR-08",
    "lineId": "ibara_railway",
    "number": 8,
    "name": "小田",
    "nameKana": 'おだ',
    "nameEn": 'Oda',
    "lat": 34.606033,
    "lng": 133.542429,
    "transfers": [],
    "address": '岡山県小田郡矢掛町小田5546-1',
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
    "id": "IBR-09",
    "lineId": "ibara_railway",
    "number": 9,
    "name": "早雲の里荏原",
    "nameKana": 'そううんのさとえばら',
    "nameEn": 'Sounnosato-Ebara',
    "lat": 34.596785,
    "lng": 133.507993,
    "transfers": [],
    "address": '岡山県井原市東江原町856-4',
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
    "id": "IBR-10",
    "lineId": "ibara_railway",
    "number": 10,
    "name": "井原",
    "nameKana": 'いばら',
    "nameEn": 'Ibara',
    "lat": 34.592848,
    "lng": 133.469049,
    "transfers": [],
    "address": '岡山県井原市七日市町943-3',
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
    "id": "IBR-11",
    "lineId": "ibara_railway",
    "number": 11,
    "name": "いずえ",
    "nameKana": 'いずえ',
    "nameEn": 'Izue',
    "lat": 34.587989,
    "lng": 133.450862,
    "transfers": [],
    "address": '岡山県井原市下出部町280-3',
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
    "id": "IBR-12",
    "lineId": "ibara_railway",
    "number": 12,
    "name": "子守唄の里高屋",
    "nameKana": 'こもりうたのさとたかや',
    "nameEn": 'Komoriuta no sato Takaya',
    "lat": 34.581839,
    "lng": 133.433347,
    "transfers": [],
    "address": '岡山県井原市高屋町3丁目5-1',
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
    "id": "IBR-13",
    "lineId": "ibara_railway",
    "number": 13,
    "name": "御領",
    "nameKana": 'ごりょう',
    "nameEn": 'Goryo',
    "lat": 34.564999,
    "lng": 133.402595,
    "transfers": [],
    "address": '広島県福山市神辺町字下御領256-4',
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
    "id": "IBR-14",
    "lineId": "ibara_railway",
    "number": 14,
    "name": "湯野",
    "nameKana": 'ゆの',
    "nameEn": 'Yuno',
    "lat": 34.552881,
    "lng": 133.38697,
    "transfers": [],
    "address": '広島県福山市神辺町字湯野86-2',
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
    "id": "IBR-15",
    "lineId": "ibara_railway",
    "number": 15,
    "name": "神辺",
    "nameKana": 'かんなべ',
    "nameEn": 'Kannabe',
    "lat": 34.537143,
    "lng": 133.378692,
    "transfers": [
      "JR福塩線"
    ],
    "address": '広島県福山市神辺町大字川南746-2',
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
