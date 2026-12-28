import type { Station } from '../../../types';

export const JR_INBI_STATIONS: Station[] = [
  {
    "id": "JRB-01",
    "lineId": "jr_inbi",
    "number": 1,
    "name": "鳥取",
    "nameKana": 'とっとり',
    "nameEn": 'Tottori',
    "lat": 35.494034,
    "lng": 134.225954,
    "transfers": [
      "JR山陰本線（城崎温泉～鳥取）",
      "JR山陰本線（鳥取～米子）"
    ],
    "address": '鳥取県鳥取市東品治町111-1',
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
    "id": "JRB-02",
    "lineId": "jr_inbi",
    "number": 2,
    "name": "津ノ井",
    "nameKana": 'つのい',
    "nameEn": 'Tsunoi',
    "lat": 35.461295,
    "lng": 134.248587,
    "transfers": [],
    "address": '鳥取県鳥取市津ノ井271-7',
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
    "id": "JRB-03",
    "lineId": "jr_inbi",
    "number": 3,
    "name": "東郡家",
    "nameKana": 'ひがしこおげ',
    "nameEn": 'Higashi-Koge',
    "lat": 35.428834,
    "lng": 134.260012,
    "transfers": [],
    "address": '鳥取県八頭郡八頭町堀越6',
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
    "id": "JRB-04",
    "lineId": "jr_inbi",
    "number": 4,
    "name": "郡家",
    "nameKana": 'こおげ',
    "nameEn": 'Koge',
    "lat": 35.4132,
    "lng": 134.251143,
    "transfers": [
      "若桜鉄道若桜線"
    ],
    "address": '鳥取県八頭郡八頭町郡家649',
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
    "id": "JRB-05",
    "lineId": "jr_inbi",
    "number": 5,
    "name": "河原",
    "nameKana": 'かわはら',
    "nameEn": 'Kawahara',
    "lat": 35.397595,
    "lng": 134.223018,
    "transfers": [],
    "address": '鳥取県八頭郡八頭町国中598-1',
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
    "id": "JRB-06",
    "lineId": "jr_inbi",
    "number": 6,
    "name": "国英",
    "nameKana": 'くにふさ',
    "nameEn": 'Kunifusa',
    "lat": 35.373012,
    "lng": 134.217782,
    "transfers": [],
    "address": '鳥取県鳥取市河原町釜口',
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
    "id": "JRB-07",
    "lineId": "jr_inbi",
    "number": 7,
    "name": "鷹狩",
    "nameKana": 'たかがり',
    "nameEn": 'Takagari',
    "lat": 35.354242,
    "lng": 134.206226,
    "transfers": [],
    "address": '鳥取県鳥取市用瀬町鷹狩',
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
    "id": "JRB-08",
    "lineId": "jr_inbi",
    "number": 8,
    "name": "用瀬",
    "nameKana": 'もちがせ',
    "nameEn": 'Mochigase',
    "lat": 35.343454,
    "lng": 134.204927,
    "transfers": [],
    "address": '鳥取県鳥取市用瀬町用瀬501',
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
    "id": "JRB-09",
    "lineId": "jr_inbi",
    "number": 9,
    "name": "因幡社",
    "nameKana": 'いなばやしろ',
    "nameEn": 'Inaba-Yashiro',
    "lat": 35.312465,
    "lng": 134.196612,
    "transfers": [],
    "address": '鳥取県鳥取市用瀬町宮原',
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
    "id": "JRB-10",
    "lineId": "jr_inbi",
    "number": 10,
    "name": "智頭",
    "nameKana": 'ちず',
    "nameEn": 'Chizu',
    "lat": 35.265147,
    "lng": 134.225557,
    "transfers": [
      "智頭急行智頭線"
    ],
    "address": '鳥取県八頭郡智頭町大字智頭1862-2',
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
    "id": "JRB-11",
    "lineId": "jr_inbi",
    "number": 11,
    "name": "土師",
    "nameKana": 'はじ',
    "nameEn": 'Haji',
    "lat": 35.232813,
    "lng": 134.225789,
    "transfers": [],
    "address": '鳥取県八頭郡智頭町大字三吉29',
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
    "id": "JRB-12",
    "lineId": "jr_inbi",
    "number": 12,
    "name": "那岐",
    "nameKana": 'なぎ',
    "nameEn": 'Nagi',
    "lat": 35.213839,
    "lng": 134.21042,
    "transfers": [],
    "address": '鳥取県八頭郡智頭町大字大背116-2',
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
    "id": "JRB-13",
    "lineId": "jr_inbi",
    "number": 13,
    "name": "美作河井",
    "nameKana": 'みまさかかわい',
    "nameEn": 'Mimasaka-Kawai',
    "lat": 35.205307,
    "lng": 134.10701,
    "transfers": [],
    "address": '岡山県津山市加茂町山下51-2',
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
    "id": "JRB-14",
    "lineId": "jr_inbi",
    "number": 14,
    "name": "知和",
    "nameKana": 'ちわ',
    "nameEn": 'Chiwa',
    "lat": 35.192854,
    "lng": 134.077514,
    "transfers": [],
    "address": '岡山県津山市加茂町小渕918-4',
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
    "id": "JRB-15",
    "lineId": "jr_inbi",
    "number": 15,
    "name": "美作加茂",
    "nameKana": 'みまさかかも',
    "nameEn": 'Mimasaka-Kamo',
    "lat": 35.169468,
    "lng": 134.062273,
    "transfers": [],
    "address": '岡山県津山市加茂町桑原178-3',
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
    "id": "JRB-16",
    "lineId": "jr_inbi",
    "number": 16,
    "name": "三浦",
    "nameKana": 'みうら',
    "nameEn": 'Miura',
    "lat": 35.141664,
    "lng": 134.078021,
    "transfers": [],
    "address": '岡山県津山市三浦',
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
    "id": "JRB-17",
    "lineId": "jr_inbi",
    "number": 17,
    "name": "美作滝尾",
    "nameKana": 'みまさかたきお',
    "nameEn": 'Mimasaka-Takio',
    "lat": 35.123641,
    "lng": 134.071372,
    "transfers": [],
    "address": '岡山県津山市堀坂263',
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
    "id": "JRB-18",
    "lineId": "jr_inbi",
    "number": 18,
    "name": "高野",
    "nameKana": 'たかの',
    "nameEn": 'Takano',
    "lat": 35.080477,
    "lng": 134.06598,
    "transfers": [],
    "address": '岡山県津山市高野本郷1896-2',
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
    "id": "JRB-19",
    "lineId": "jr_inbi",
    "number": 19,
    "name": "東津山",
    "nameKana": 'ひがしつやま',
    "nameEn": 'Higashi-Tsuyama',
    "lat": 35.058674,
    "lng": 134.031428,
    "transfers": [
      "JR姫新線（上月～新見）",
      "JR津山線"
    ],
    "address": '岡山県津山市川崎203',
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
