import type { Station } from '../../../types';

export const NANKAI_KOYA_STATIONS: Station[] = [
  {
    "id": "NKK-01",
    "stationNumber": "NK01",
    "lineId": "nankai_koya",
    "number": 1,
    "name": "難波",
    "nameKana": "なんば",
    "nameEn": 'Namba',
    "lat": 34.663592,
    "lng": 135.501899,
    "transfers": [
      "南海本線",
      "Osaka Metro御堂筋線",
      "Osaka Metro四つ橋線",
      "Osaka Metro千日前線",
      "近鉄難波線",
      "阪神なんば線",
      "JR大和路線"
    ],
    "address": "大阪府大阪市中央区難波",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-02",
    "stationNumber": "NK02",
    "lineId": "nankai_koya",
    "number": 2,
    "name": "今宮戎",
    "nameKana": 'いまみやえびす',
    "nameEn": 'Imaimiyaebisu',
    "lat": 34.655067,
    "lng": 135.501521,
    "transfers": [],
    "address": '大阪府大阪市浪速区敷津東3丁目2-11',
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
    "id": "NKK-03",
    "stationNumber": "NK03",
    "lineId": "nankai_koya",
    "number": 3,
    "name": "新今宮",
    "nameKana": 'しんいまみや',
    "nameEn": 'Shin-Imamiya',
    "lat": 34.650126,
    "lng": 135.500282,
    "transfers": [],
    "address": '大阪府大阪市浪速区恵美須西三丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-04",
    "stationNumber": "NK04",
    "lineId": "nankai_koya",
    "number": 4,
    "name": "萩ノ茶屋",
    "nameKana": 'はぎのちゃや',
    "nameEn": 'Haginochaya',
    "lat": 34.645847,
    "lng": 135.499072,
    "transfers": [],
    "address": '大阪府大阪市西成区萩之茶屋3丁目5番38号',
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
    "id": "NKK-05",
    "stationNumber": "NK05",
    "lineId": "nankai_koya",
    "number": 5,
    "name": "天下茶屋",
    "nameKana": 'てんがちゃや',
    "nameEn": 'Tengachaya',
    "lat": 34.637538,
    "lng": 135.496675,
    "transfers": [],
    "address": '大阪府大阪市西成区岸里1丁目1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-06",
    "stationNumber": "NK06",
    "lineId": "nankai_koya",
    "number": 6,
    "name": "岸里玉出",
    "nameKana": 'きしのさとたまで',
    "nameEn": 'Kishinosato-tamade',
    "lat": 34.629508,
    "lng": 135.494608,
    "transfers": [],
    "address": '大阪府大阪市西成区玉出東1丁目1-17',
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
    "id": "NKK-07",
    "stationNumber": "NK51",
    "lineId": "nankai_koya",
    "number": 7,
    "name": "帝塚山",
    "nameKana": 'てづかやま',
    "nameEn": 'Tezukayama',
    "lat": 34.621457,
    "lng": 135.498223,
    "transfers": [],
    "address": '大阪府大阪市住吉区帝塚山西1丁目5-8',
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
    "id": "NKK-08",
    "stationNumber": "NK52",
    "lineId": "nankai_koya",
    "number": 8,
    "name": "住吉東",
    "nameKana": 'すみよしひがし',
    "nameEn": 'Sumiyoshihigashi',
    "lat": 34.612897,
    "lng": 135.497632,
    "transfers": [],
    "address": '大阪府大阪市住吉区住吉1丁目8-49',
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
    "id": "NKK-09",
    "stationNumber": "NK53",
    "lineId": "nankai_koya",
    "number": 9,
    "name": "沢ノ町",
    "nameKana": 'さわのちょう',
    "nameEn": 'Sawanochō',
    "lat": 34.605846,
    "lng": 135.496912,
    "transfers": [],
    "address": '大阪府大阪市住吉区殿辻2丁目4-3',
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
    "id": "NKK-10",
    "stationNumber": "NK54",
    "lineId": "nankai_koya",
    "number": 10,
    "name": "我孫子前",
    "nameKana": 'あびこまえ',
    "nameEn": 'Abikomae',
    "lat": 34.600406,
    "lng": 135.496959,
    "transfers": [],
    "address": '大阪府大阪市住吉区遠里小野1丁目11-17',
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
    "id": "NKK-11",
    "stationNumber": "NK55",
    "lineId": "nankai_koya",
    "number": 11,
    "name": "浅香山",
    "nameKana": 'あさかやま',
    "nameEn": 'Asakayama',
    "lat": 34.589062,
    "lng": 135.490851,
    "transfers": [],
    "address": '大阪府堺市堺区高須町3丁3-1',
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
    "id": "NKK-12",
    "stationNumber": "NK56",
    "lineId": "nankai_koya",
    "number": 12,
    "name": "堺東",
    "nameKana": 'さかいひがし',
    "nameEn": 'Sakaihigashi',
    "lat": 34.575508,
    "lng": 135.484973,
    "transfers": [],
    "address": '大阪府堺市堺区三国ヶ丘御幸通63',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-13",
    "stationNumber": "NK57",
    "lineId": "nankai_koya",
    "number": 13,
    "name": "三国ヶ丘",
    "nameKana": 'みくにがおか',
    "nameEn": 'Mikunigaoka',
    "lat": 34.565839,
    "lng": 135.491944,
    "transfers": [
      "JR阪和線"
    ],
    "address": '大阪府堺市堺区向陵西町四丁',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "NKK-14",
    "stationNumber": "NK58",
    "lineId": "nankai_koya",
    "number": 14,
    "name": "百舌鳥八幡",
    "nameKana": 'もずはちまん',
    "nameEn": 'Mozuhachiman',
    "lat": 34.560571,
    "lng": 135.498671,
    "transfers": [],
    "address": '大阪府堺市堺区向陵東町2丁12-17',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "NKK-15",
    "stationNumber": "NK59",
    "lineId": "nankai_koya",
    "number": 15,
    "name": "中百舌鳥",
    "nameKana": 'なかもず',
    "nameEn": 'Nakamozu',
    "lat": 34.556272,
    "lng": 135.504395,
    "transfers": [
      "Osaka Metro御堂筋線",
      "南海泉北線"
    ],
    "address": '大阪府堺市北区中百舌鳥町2丁196',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "NKK-16",
    "stationNumber": "NK60",
    "lineId": "nankai_koya",
    "number": 16,
    "name": "白鷺",
    "nameKana": 'しらさぎ',
    "nameEn": 'Shirasagi',
    "lat": 34.550198,
    "lng": 135.513367,
    "transfers": [],
    "address": '大阪府堺市北区金岡町1150-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "NKK-17",
    "stationNumber": "NK61",
    "lineId": "nankai_koya",
    "number": 17,
    "name": "初芝",
    "nameKana": 'はつしば',
    "nameEn": 'Hatsushiba',
    "lat": 34.542392,
    "lng": 135.526279,
    "transfers": [],
    "address": '大阪府堺市東区日置荘西町二丁1番4号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "NKK-18",
    "stationNumber": "NK62",
    "lineId": "nankai_koya",
    "number": 18,
    "name": "萩原天神",
    "nameKana": 'はぎはらてんじん',
    "nameEn": 'Hagiharatenjin',
    "lat": 34.537418,
    "lng": 135.534581,
    "transfers": [],
    "address": '大阪府堺市東区日置荘原寺町94-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "NKK-19",
    "stationNumber": "NK63",
    "lineId": "nankai_koya",
    "number": 19,
    "name": "北野田",
    "nameKana": 'きたのだ',
    "nameEn": 'Kitanoda',
    "lat": 34.523033,
    "lng": 135.543144,
    "transfers": [],
    "address": '大阪府堺市東区北野田51-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "NKK-20",
    "stationNumber": "NK64",
    "lineId": "nankai_koya",
    "number": 20,
    "name": "狭山",
    "nameKana": 'さやま',
    "nameEn": 'Sayama',
    "lat": 34.516353,
    "lng": 135.548508,
    "transfers": [],
    "address": '大阪府大阪狭山市池尻中1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp'],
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
    "id": "NKK-21",
    "stationNumber": "NK65",
    "lineId": "nankai_koya",
    "number": 21,
    "name": "大阪狭山市",
    "nameKana": 'おおさかさやまし',
    "nameEn": 'Ōsakasayamashi',
    "lat": 34.504137,
    "lng": 135.557492,
    "transfers": [],
    "address": '大阪府大阪狭山市狭山4丁目2340-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp'],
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
    "id": "NKK-22",
    "stationNumber": "NK66",
    "lineId": "nankai_koya",
    "number": 22,
    "name": "金剛",
    "nameKana": 'こんごう',
    "nameEn": 'Kongō',
    "lat": 34.495264,
    "lng": 135.55938,
    "transfers": [],
    "address": '大阪府大阪狭山市金剛1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-23",
    "stationNumber": "NK67",
    "lineId": "nankai_koya",
    "number": 23,
    "name": "滝谷",
    "nameKana": 'たきだに',
    "nameEn": 'Takidani',
    "lat": 34.479221,
    "lng": 135.562304,
    "transfers": [],
    "address": '大阪府富田林市須賀2丁目26-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp'],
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
    "id": "NKK-24",
    "stationNumber": "NK68",
    "lineId": "nankai_koya",
    "number": 24,
    "name": "千代田",
    "nameKana": 'ちよだ',
    "nameEn": 'Chiyoda',
    "lat": 34.468889,
    "lng": 135.566396,
    "transfers": [],
    "address": '大阪府河内長野市木戸1丁目1-13',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp'],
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
    "id": "NKK-25",
    "stationNumber": "NK69",
    "lineId": "nankai_koya",
    "number": 25,
    "name": "河内長野",
    "nameKana": 'かわちながの',
    "nameEn": 'Kawachinagano',
    "lat": 34.45146,
    "lng": 135.573242,
    "transfers": [
      "近鉄長野線"
    ],
    "address": '大阪府河内長野市本町29-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-26",
    "stationNumber": "NK70",
    "lineId": "nankai_koya",
    "number": 26,
    "name": "三日市町",
    "nameKana": 'みっかいちちょう',
    "nameEn": 'Mikkaichichō',
    "lat": 34.436661,
    "lng": 135.571305,
    "transfers": [],
    "address": '大阪府河内長野市三日市町1125',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "NKK-27",
    "stationNumber": "NK71",
    "lineId": "nankai_koya",
    "number": 27,
    "name": "美加の台",
    "nameKana": 'みかのだい',
    "nameEn": 'Mikanodai',
    "lat": 34.424379,
    "lng": 135.577608,
    "transfers": [],
    "address": '大阪府河内長野市石仏191-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp'],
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
    "id": "NKK-28",
    "stationNumber": "NK72",
    "lineId": "nankai_koya",
    "number": 28,
    "name": "千早口",
    "nameKana": 'ちはやぐち',
    "nameEn": 'Chihayaguchi',
    "lat": 34.411723,
    "lng": 135.590128,
    "transfers": [],
    "address": '大阪府河内長野市岩瀬1343',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express'],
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
    "id": "NKK-29",
    "stationNumber": "NK73",
    "lineId": "nankai_koya",
    "number": 29,
    "name": "天見",
    "nameKana": 'あまみ',
    "nameEn": 'Amami',
    "lat": 34.397173,
    "lng": 135.59555,
    "transfers": [],
    "address": '大阪府河内長野市天見195-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express'],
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
    "id": "NKK-30",
    "stationNumber": "NK74",
    "lineId": "nankai_koya",
    "number": 30,
    "name": "紀見峠",
    "nameKana": 'きみとうげ',
    "nameEn": 'Kimitōge',
    "lat": 34.366115,
    "lng": 135.600154,
    "transfers": [],
    "address": '和歌山県橋本市矢倉脇226-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express'],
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
    "id": "NKK-31",
    "stationNumber": "NK75",
    "lineId": "nankai_koya",
    "number": 31,
    "name": "林間田園都市",
    "nameKana": 'りんかんでんえんとし',
    "nameEn": 'Rinkanden-Entoshi',
    "lat": 34.355512,
    "lng": 135.603325,
    "transfers": [],
    "address": '和歌山県橋本市三石台1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-32",
    "stationNumber": "NK76",
    "lineId": "nankai_koya",
    "number": 32,
    "name": "御幸辻",
    "nameKana": 'みゆきつじ',
    "nameEn": 'Miyukitsuji',
    "lat": 34.337883,
    "lng": 135.602114,
    "transfers": [],
    "address": '和歌山県橋本市御幸辻567-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-33",
    "stationNumber": "NK77",
    "lineId": "nankai_koya",
    "number": 33,
    "name": "橋本",
    "nameKana": 'はしもと',
    "nameEn": 'Hashimoto',
    "lat": 34.318457,
    "lng": 135.614598,
    "transfers": [
      "JR和歌山線"
    ],
    "address": '和歌山県橋本市古佐田一丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-34",
    "stationNumber": "NK78",
    "lineId": "nankai_koya",
    "number": 34,
    "name": "紀伊清水",
    "nameKana": 'きいしみず',
    "nameEn": 'Kii-Shimizu',
    "lat": 34.307453,
    "lng": 135.604602,
    "transfers": [],
    "address": '和歌山県橋本市清水558-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-35",
    "stationNumber": "NK79",
    "lineId": "nankai_koya",
    "number": 35,
    "name": "学文路",
    "nameKana": 'かむろ',
    "nameEn": 'Kamuro',
    "lat": 34.296577,
    "lng": 135.580062,
    "transfers": [],
    "address": '和歌山県橋本市学文路361-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-36",
    "stationNumber": "NK80",
    "lineId": "nankai_koya",
    "number": 36,
    "name": "九度山",
    "nameKana": 'くどやま',
    "nameEn": 'Kudoyama',
    "lat": 34.288059,
    "lng": 135.564614,
    "transfers": [],
    "address": '和歌山県伊都郡九度山町大字九度山123-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NKK-37",
    "stationNumber": "NK81",
    "lineId": "nankai_koya",
    "number": 37,
    "name": "高野下",
    "nameKana": 'こうやした',
    "nameEn": 'Kōyashita',
    "lat": 34.271695,
    "lng": 135.566413,
    "transfers": [],
    "address": '和歌山県伊都郡九度山町大字椎出8-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-38",
    "stationNumber": "NK82",
    "lineId": "nankai_koya",
    "number": 38,
    "name": "下古沢",
    "nameKana": 'しもこさわ',
    "nameEn": 'Shimo-Kosawa',
    "lat": 34.266491,
    "lng": 135.553093,
    "transfers": [],
    "address": '和歌山県伊都郡九度山町下古沢',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-39",
    "stationNumber": "NK83",
    "lineId": "nankai_koya",
    "number": 39,
    "name": "上古沢",
    "nameKana": 'かみこさわ',
    "nameEn": 'Kami-Kosawa',
    "lat": 34.257485,
    "lng": 135.548114,
    "transfers": [],
    "address": '和歌山県伊都郡九度山町上古沢',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-40",
    "stationNumber": "NK84",
    "lineId": "nankai_koya",
    "number": 40,
    "name": "紀伊細川",
    "nameKana": 'きいほそかわ',
    "nameEn": 'Kii-Hosokawa',
    "lat": 34.23588,
    "lng": 135.553766,
    "transfers": [],
    "address": '和歌山県伊都郡高野町大字細川732',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-41",
    "stationNumber": "NK85",
    "lineId": "nankai_koya",
    "number": 41,
    "name": "紀伊神谷",
    "nameKana": 'きいかみや',
    "nameEn": 'Kii-Kamiya',
    "lat": 34.242687,
    "lng": 135.571189,
    "transfers": [],
    "address": '和歌山県伊都郡高野町細川神谷',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "NKK-42",
    "stationNumber": "NK86",
    "lineId": "nankai_koya",
    "number": 42,
    "name": "極楽橋",
    "nameKana": 'ごくらくばし',
    "nameEn": 'Gokurakubashi',
    "lat": 34.234099,
    "lng": 135.582184,
    "transfers": [
      "南海高野山ケーブル"
    ],
    "address": '和歌山県伊都郡高野町高野山国有林',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
