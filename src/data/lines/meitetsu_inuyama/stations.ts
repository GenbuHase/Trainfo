import type { Station } from '../../../types';

export const MEITETSU_INUYAMA_STATIONS: Station[] = [
  {
    "id": "IY-01",
    "stationNumber": "NH38",
    "lineId": "meitetsu_inuyama",
    "number": 1,
    "name": "東枇杷島",
    "nameKana": 'ひがしびわじま',
    "nameEn": 'Higashi-Biwajima',
    "lat": 35.189587,
    "lng": 136.870122,
    "transfers": [
      "名鉄名古屋本線"
    ],
    "address": '愛知県名古屋市西区枇杷島1丁目18-9',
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
    "id": "IY-02",
    "stationNumber": "IY01",
    "lineId": "meitetsu_inuyama",
    "number": 2,
    "name": "下小田井",
    "nameKana": 'しもおたい',
    "nameEn": 'Shimo-Otai',
    "lat": 35.202101,
    "lng": 136.870634,
    "transfers": [],
    "address": '愛知県清須市西枇杷島町上新36番地',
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
    "id": "IY-03",
    "stationNumber": "IY02",
    "lineId": "meitetsu_inuyama",
    "number": 3,
    "name": "中小田井",
    "nameKana": 'なかおたい',
    "nameEn": 'Naka-Otai',
    "lat": 35.214802,
    "lng": 136.876867,
    "transfers": [],
    "address": '愛知県名古屋市西区中小田井一丁目688番地',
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
    "id": "IY-04",
    "stationNumber": "IY03",
    "lineId": "meitetsu_inuyama",
    "number": 4,
    "name": "上小田井",
    "nameKana": 'かみおたい',
    "nameEn": 'Kami-Otai',
    "lat": 35.223587,
    "lng": 136.876989,
    "transfers": [
      "名古屋市営地下鉄鶴舞線",
      "JR東海交通事業城北線"
    ],
    "address": '愛知県名古屋市西区貴生町90',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "IY-05",
    "stationNumber": "IY04",
    "lineId": "meitetsu_inuyama",
    "number": 5,
    "name": "西春",
    "nameKana": 'にしはる',
    "nameEn": 'Nishiharu',
    "lat": 35.244593,
    "lng": 136.871233,
    "transfers": [],
    "address": '愛知県北名古屋市九之坪南町1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "IY-06",
    "stationNumber": "IY05",
    "lineId": "meitetsu_inuyama",
    "number": 6,
    "name": "徳重・名古屋芸大",
    "nameKana": 'とくしげなごやげいだい',
    "nameEn": 'Tokushige-Nagoya-Geidai',
    "lat": 35.256006,
    "lng": 136.873392,
    "transfers": [],
    "address": '愛知県北名古屋市徳重広畑35',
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
    "id": "IY-07",
    "stationNumber": "IY06",
    "lineId": "meitetsu_inuyama",
    "number": 7,
    "name": "大山寺",
    "nameKana": 'たいさんじ',
    "nameEn": 'Taisanji',
    "lat": 35.263591,
    "lng": 136.874777,
    "transfers": [],
    "address": '愛知県岩倉市大山寺町東出993番地1',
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
    "id": "IY-08",
    "stationNumber": "IY07",
    "lineId": "meitetsu_inuyama",
    "number": 8,
    "name": "岩倉",
    "nameKana": 'いわくら',
    "nameEn": 'Iwakura',
    "lat": 35.27828,
    "lng": 136.873303,
    "transfers": [],
    "address": '愛知県岩倉市本町一丁田34番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "IY-09",
    "stationNumber": "IY08",
    "lineId": "meitetsu_inuyama",
    "number": 9,
    "name": "石仏",
    "nameKana": 'いしぼとけ',
    "nameEn": 'Ishibotoke',
    "lat": 35.2962,
    "lng": 136.871209,
    "transfers": [],
    "address": '愛知県岩倉市石仏町中屋敷662',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "IY-10",
    "stationNumber": "IY09",
    "lineId": "meitetsu_inuyama",
    "number": 10,
    "name": "布袋",
    "nameKana": 'ほてい',
    "nameEn": 'Hotei',
    "lat": 35.317661,
    "lng": 136.872975,
    "transfers": [],
    "address": '愛知県江南市布袋下山町東106番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "IY-11",
    "stationNumber": "IY10",
    "lineId": "meitetsu_inuyama",
    "number": 11,
    "name": "江南",
    "nameKana": 'こうなん',
    "nameEn": 'Kōnan',
    "lat": 35.335068,
    "lng": 136.872197,
    "transfers": [],
    "address": '愛知県江南市古知野町朝日283',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "IY-12",
    "stationNumber": "IY11",
    "lineId": "meitetsu_inuyama",
    "number": 12,
    "name": "柏森",
    "nameKana": 'かしわもり',
    "nameEn": 'Kashiwamori',
    "lat": 35.34494,
    "lng": 136.900724,
    "transfers": [],
    "address": '愛知県丹羽郡扶桑町大字柏森字天神1番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "IY-13",
    "stationNumber": "IY12",
    "lineId": "meitetsu_inuyama",
    "number": 13,
    "name": "扶桑",
    "nameKana": 'ふそう',
    "nameEn": 'Fusō',
    "lat": 35.35963,
    "lng": 136.916035,
    "transfers": [],
    "address": '愛知県丹羽郡扶桑町大字高雄字下山91番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "IY-14",
    "stationNumber": "IY13",
    "lineId": "meitetsu_inuyama",
    "number": 14,
    "name": "木津用水",
    "nameKana": 'こつようすい',
    "nameEn": 'Kotsuyōsui',
    "lat": 35.367029,
    "lng": 136.926156,
    "transfers": [],
    "address": '愛知県丹羽郡扶桑町高雄字米ノ山266番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "IY-15",
    "stationNumber": "IY14",
    "lineId": "meitetsu_inuyama",
    "number": 15,
    "name": "犬山口",
    "nameKana": 'いぬやまぐち',
    "nameEn": 'Inuyamaguchi',
    "lat": 35.374298,
    "lng": 136.939998,
    "transfers": [],
    "address": '愛知県犬山市大字犬山字末友21番地4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "IY-16",
    "stationNumber": "IY15",
    "lineId": "meitetsu_inuyama",
    "number": 16,
    "name": "犬山",
    "nameKana": 'いぬやま',
    "nameEn": 'Inuyama',
    "lat": 35.380286,
    "lng": 136.945798,
    "transfers": [
      "名鉄広見線",
      "名鉄小牧線"
    ],
    "address": '愛知県犬山市大字犬山字富士見町14番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "IY-17",
    "stationNumber": "IY16",
    "lineId": "meitetsu_inuyama",
    "number": 17,
    "name": "犬山遊園",
    "nameKana": 'いぬやまゆうえん',
    "nameEn": 'Inuyama-Yūen',
    "lat": 35.390794,
    "lng": 136.946902,
    "transfers": [],
    "address": '愛知県犬山市大字犬山字瑞泉寺24-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "IY-18",
    "stationNumber": "IY17",
    "lineId": "meitetsu_inuyama",
    "number": 18,
    "name": "新鵜沼",
    "nameKana": 'しんうぬま',
    "nameEn": 'Shin-Unuma',
    "lat": 35.396719,
    "lng": 136.944315,
    "transfers": [
      "JR高山本線",
      "名鉄各務原線"
    ],
    "address": '岐阜県各務原市鵜沼南町5丁目215',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
