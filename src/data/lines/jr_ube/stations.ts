import type { Station } from '../../../types';

export const JR_UBE_STATIONS: Station[] = [
  {
    "id": "JRUB-01",
    "lineId": "jr_ube",
    "number": 1,
    "name": "新山口",
    "nameKana": 'しんやまぐち',
    "nameEn": 'Shin-Yamaguchi',
    "lat": 34.093064,
    "lng": 131.396875,
    "transfers": [
      "JR山陽新幹線",
      "JR山陽本線（岩国～下関）",
      "JR山口線"
    ],
    "address": '山口県山口市小郡令和一丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "JRUB-02",
    "lineId": "jr_ube",
    "number": 2,
    "name": "上嘉川",
    "nameKana": 'かみかがわ',
    "nameEn": 'Kami-Kagawa',
    "lat": 34.073749,
    "lng": 131.378998,
    "transfers": [],
    "address": '山口県山口市嘉川',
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
    "id": "JRUB-03",
    "lineId": "jr_ube",
    "number": 3,
    "name": "深溝",
    "nameKana": 'ふかみぞ',
    "nameEn": 'Fukamizo',
    "lat": 34.046934,
    "lng": 131.371378,
    "transfers": [],
    "address": '山口県山口市深溝1597',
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
    "id": "JRUB-04",
    "lineId": "jr_ube",
    "number": 4,
    "name": "周防佐山",
    "nameKana": 'すおうさやま',
    "nameEn": 'Suo-Sayama',
    "lat": 34.034887,
    "lng": 131.363712,
    "transfers": [],
    "address": '山口県山口市佐山1094',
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
    "id": "JRUB-05",
    "lineId": "jr_ube",
    "number": 5,
    "name": "岩倉",
    "nameKana": 'いわくら',
    "nameEn": 'Iwakura',
    "lat": 34.023422,
    "lng": 131.36003,
    "transfers": [],
    "address": '山口県山口市阿知須714',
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
    "id": "JRUB-06",
    "lineId": "jr_ube",
    "number": 6,
    "name": "阿知須",
    "nameKana": 'あじす',
    "nameEn": 'Ajisu',
    "lat": 34.010736,
    "lng": 131.356632,
    "transfers": [],
    "address": '山口県山口市阿知須4775-2',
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
    "id": "JRUB-07",
    "lineId": "jr_ube",
    "number": 7,
    "name": "岐波",
    "nameKana": 'きわ',
    "nameEn": 'Kiwa',
    "lat": 33.990089,
    "lng": 131.348021,
    "transfers": [],
    "address": '山口県宇部市大字東岐波1075',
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
    "id": "JRUB-08",
    "lineId": "jr_ube",
    "number": 8,
    "name": "丸尾",
    "nameKana": 'まるお',
    "nameEn": 'Maruo',
    "lat": 33.970125,
    "lng": 131.336846,
    "transfers": [],
    "address": '山口県宇部市大字東岐波5034',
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
    "id": "JRUB-09",
    "lineId": "jr_ube",
    "number": 9,
    "name": "床波",
    "nameKana": 'とこなみ',
    "nameEn": 'Tokonami',
    "lat": 33.952538,
    "lng": 131.305386,
    "transfers": [],
    "address": '山口県宇部市床波2丁目4-16',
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
    "id": "JRUB-10",
    "lineId": "jr_ube",
    "number": 10,
    "name": "常盤",
    "nameKana": 'ときわ',
    "nameEn": 'Tokiwa',
    "lat": 33.940771,
    "lng": 131.292176,
    "transfers": [],
    "address": '山口県宇部市大字西岐波1393',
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
    "id": "JRUB-11",
    "lineId": "jr_ube",
    "number": 11,
    "name": "草江",
    "nameKana": 'くさえ',
    "nameEn": 'Kusae',
    "lat": 33.936684,
    "lng": 131.274248,
    "transfers": [],
    "address": '山口県宇部市草江4丁目1-37',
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
    "id": "JRUB-12",
    "lineId": "jr_ube",
    "number": 12,
    "name": "宇部岬",
    "nameKana": 'うべみさき',
    "nameEn": 'Ubemisaki',
    "lat": 33.934756,
    "lng": 131.262249,
    "transfers": [],
    "address": '山口県宇部市松山町5丁目4-6',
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
    "id": "JRUB-13",
    "lineId": "jr_ube",
    "number": 13,
    "name": "東新川",
    "nameKana": 'ひがししんかわ',
    "nameEn": 'Higashi-Shinkawa',
    "lat": 33.948477,
    "lng": 131.257023,
    "transfers": [],
    "address": '山口県宇部市東新川町2-17',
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
    "id": "JRUB-14",
    "lineId": "jr_ube",
    "number": 14,
    "name": "琴芝",
    "nameKana": 'ことしば',
    "nameEn": 'Kotoshiba',
    "lat": 33.952872,
    "lng": 131.25195,
    "transfers": [],
    "address": '山口県宇部市琴芝町2丁目6-1',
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
    "id": "JRUB-15",
    "lineId": "jr_ube",
    "number": 15,
    "name": "宇部新川",
    "nameKana": 'うべしんかわ',
    "nameEn": 'Ube-Shinkawa',
    "lat": 33.95866,
    "lng": 131.242602,
    "transfers": [],
    "address": '山口県宇部市上町1丁目7-7',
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
    "id": "JRUB-16",
    "lineId": "jr_ube",
    "number": 16,
    "name": "居能",
    "nameKana": 'いのう',
    "nameEn": 'Inō',
    "lat": 33.96718,
    "lng": 131.227978,
    "transfers": [
      "JR小野田線"
    ],
    "address": '山口県宇部市居能町2丁目12-13',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
    "id": "JRUB-17",
    "lineId": "jr_ube",
    "number": 17,
    "name": "岩鼻",
    "nameKana": 'いわはな',
    "nameEn": 'Iwahana',
    "lat": 33.978774,
    "lng": 131.225344,
    "transfers": [],
    "address": '山口県宇部市岩鼻町1-1',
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
    "id": "JRUB-18",
    "lineId": "jr_ube",
    "number": 18,
    "name": "宇部",
    "nameKana": 'うべ',
    "nameEn": 'Ube',
    "lat": 34.003247,
    "lng": 131.222043,
    "transfers": [
      "JR山陽本線（岩国～下関）"
    ],
    "address": '山口県宇部市西宇部南4丁目4-18',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local'],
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
