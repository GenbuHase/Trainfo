import type { Station } from '../../../types';

export const KINTETSU_MINAMI_OSAKA_STATIONS: Station[] = [
  {
    "id": "KFM-01",
    "stationNumber": "F01",
    "lineId": "kintetsu_minami_osaka",
    "number": 1,
    "name": "大阪阿部野橋",
    "nameKana": 'おおさかあべのばし',
    "nameEn": 'Ōsaka Abenobashi',
    "lat": 34.645328,
    "lng": 135.515346,
    "transfers": [
      "JR大阪環状線",
      "JR大和路線",
      "JR阪和線",
      "Osaka Metro御堂筋線",
      "Osaka Metro谷町線",
      "阪堺上町線"
    ],
    "address": '大阪府大阪市阿倍野区阿倍野筋1丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'limited_exp'],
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
    "id": "KFM-02",
    "stationNumber": "F02",
    "lineId": "kintetsu_minami_osaka",
    "number": 2,
    "name": "河堀口",
    "nameKana": 'こぼれぐち',
    "nameEn": 'Koboreguchi',
    "lat": 34.641148,
    "lng": 135.524152,
    "transfers": [],
    "address": '大阪府大阪市阿倍野区天王寺町南2丁目24-1',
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
    "id": "KFM-03",
    "stationNumber": "F03",
    "lineId": "kintetsu_minami_osaka",
    "number": 3,
    "name": "北田辺",
    "nameKana": 'きたたなべ',
    "nameEn": 'Kita-Tanabe',
    "lat": 34.632289,
    "lng": 135.528878,
    "transfers": [],
    "address": '大阪府大阪市東住吉区北田辺4丁目16-29',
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
    "id": "KFM-04",
    "stationNumber": "F04",
    "lineId": "kintetsu_minami_osaka",
    "number": 4,
    "name": "今川",
    "nameKana": 'いまがわ',
    "nameEn": 'Imagawa',
    "lat": 34.626063,
    "lng": 135.53119,
    "transfers": [],
    "address": '大阪府大阪市東住吉区駒川3丁目4-55',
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
    "id": "KFM-05",
    "stationNumber": "F05",
    "lineId": "kintetsu_minami_osaka",
    "number": 5,
    "name": "針中野",
    "nameKana": 'はりなかの',
    "nameEn": 'Harinakano',
    "lat": 34.617074,
    "lng": 135.533023,
    "transfers": [],
    "address": '大阪府大阪市東住吉区駒川5丁目24-8',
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
    "id": "KFM-06",
    "stationNumber": "F06",
    "lineId": "kintetsu_minami_osaka",
    "number": 6,
    "name": "矢田",
    "nameKana": 'やた',
    "nameEn": 'Yata',
    "lat": 34.605935,
    "lng": 135.532945,
    "transfers": [],
    "address": '大阪府大阪市東住吉区矢田2丁目25-27',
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
    "id": "KFM-07",
    "stationNumber": "F07",
    "lineId": "kintetsu_minami_osaka",
    "number": 7,
    "name": "河内天美",
    "nameKana": 'かわちあまみ',
    "nameEn": 'Kawachi-Amami',
    "lat": 34.586152,
    "lng": 135.535401,
    "transfers": [],
    "address": '大阪府松原市天美南3丁目15-41',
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
    "id": "KFM-08",
    "stationNumber": "F08",
    "lineId": "kintetsu_minami_osaka",
    "number": 8,
    "name": "布忍",
    "nameKana": 'ぬのせ',
    "nameEn": 'Nunose',
    "lat": 34.577266,
    "lng": 135.539729,
    "transfers": [],
    "address": '大阪府松原市北新町1丁目2-1',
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
    "id": "KFM-09",
    "stationNumber": "F09",
    "lineId": "kintetsu_minami_osaka",
    "number": 9,
    "name": "高見ノ里",
    "nameKana": 'たかみのさと',
    "nameEn": 'Takaminosato',
    "lat": 34.575239,
    "lng": 135.546316,
    "transfers": [],
    "address": '大阪府松原市高見の里3丁目1-1',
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
    "id": "KFM-10",
    "stationNumber": "F10",
    "lineId": "kintetsu_minami_osaka",
    "number": 10,
    "name": "河内松原",
    "nameKana": 'かわちまつばら',
    "nameEn": 'Kawachi-Matsubara',
    "lat": 34.575494,
    "lng": 135.557046,
    "transfers": [],
    "address": '大阪府松原市上田3丁目5-1',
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
    "id": "KFM-11",
    "stationNumber": "F11",
    "lineId": "kintetsu_minami_osaka",
    "number": 11,
    "name": "恵我ノ荘",
    "nameKana": 'えがのしょう',
    "nameEn": 'Eganoshō',
    "lat": 34.573542,
    "lng": 135.572843,
    "transfers": [],
    "address": '大阪府羽曳野市南恵我之荘8丁目1-23',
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
    "id": "KFM-12",
    "stationNumber": "F12",
    "lineId": "kintetsu_minami_osaka",
    "number": 12,
    "name": "高鷲",
    "nameKana": 'たかわし',
    "nameEn": 'Takawashi',
    "lat": 34.571553,
    "lng": 135.584521,
    "transfers": [],
    "address": '大阪府羽曳野市島泉9丁目12',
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
    "id": "KFM-13",
    "stationNumber": "F13",
    "lineId": "kintetsu_minami_osaka",
    "number": 13,
    "name": "藤井寺",
    "nameKana": 'ふじいでら',
    "nameEn": 'Fujiidera',
    "lat": 34.571566,
    "lng": 135.594582,
    "transfers": [],
    "address": '大阪府藤井寺市岡2丁目7-18',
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
    "id": "KFM-14",
    "stationNumber": "F14",
    "lineId": "kintetsu_minami_osaka",
    "number": 14,
    "name": "土師ノ里",
    "nameKana": 'はじのさと',
    "nameEn": 'Hajinosato',
    "lat": 34.57177,
    "lng": 135.615071,
    "transfers": [],
    "address": '大阪府藤井寺市道明寺1丁目1-28',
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
    "id": "KFM-15",
    "stationNumber": "F15",
    "lineId": "kintetsu_minami_osaka",
    "number": 15,
    "name": "道明寺",
    "nameKana": 'どうみょうじ',
    "nameEn": 'Dōmyōji',
    "lat": 34.56838,
    "lng": 135.620297,
    "transfers": [
      "近鉄道明寺線"
    ],
    "address": '大阪府藤井寺市道明寺3丁目1-55',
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
    "id": "KFM-16",
    "stationNumber": "F16",
    "lineId": "kintetsu_minami_osaka",
    "number": 16,
    "name": "古市",
    "nameKana": 'ふるいち',
    "nameEn": 'Furuichi',
    "lat": 34.554225,
    "lng": 135.609162,
    "transfers": [
      "近鉄長野線"
    ],
    "address": '大阪府羽曳野市古市1丁目1-22',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'limited_exp'],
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
    "id": "KFM-17",
    "stationNumber": "F17",
    "lineId": "kintetsu_minami_osaka",
    "number": 17,
    "name": "駒ヶ谷",
    "nameKana": 'こまがたに',
    "nameEn": 'Komagatani',
    "lat": 34.545595,
    "lng": 135.622128,
    "transfers": [],
    "address": '大阪府羽曳野市駒ケ谷159-1',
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
    "id": "KFM-18",
    "stationNumber": "F18",
    "lineId": "kintetsu_minami_osaka",
    "number": 18,
    "name": "上ノ太子",
    "nameKana": 'かみのたいし',
    "nameEn": 'Kaminotaishi',
    "lat": 34.532964,
    "lng": 135.637749,
    "transfers": [],
    "address": '大阪府羽曳野市飛鳥816-1',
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
    "id": "KFM-19",
    "stationNumber": "F19",
    "lineId": "kintetsu_minami_osaka",
    "number": 19,
    "name": "二上山",
    "nameKana": 'にじょうざん',
    "nameEn": 'Nijozan',
    "lat": 34.538862,
    "lng": 135.686301,
    "transfers": [],
    "address": '奈良県香芝市畑4丁目106-2',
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
    "id": "KFM-20",
    "stationNumber": "F20",
    "lineId": "kintetsu_minami_osaka",
    "number": 20,
    "name": "二上神社口",
    "nameKana": 'にじょうじんじゃぐち',
    "nameEn": 'Nijō-Jinjaguchi',
    "lat": 34.531852,
    "lng": 135.694376,
    "transfers": [],
    "address": '奈良県葛城市加守544',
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
    "id": "KFM-21",
    "stationNumber": "F21",
    "lineId": "kintetsu_minami_osaka",
    "number": 21,
    "name": "当麻寺",
    "nameKana": 'たいまでら',
    "nameEn": 'Taimadera',
    "lat": 34.516438,
    "lng": 135.705927,
    "transfers": [],
    "address": '奈良県葛城市當麻54-2',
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
    "id": "KFM-22",
    "stationNumber": "F22",
    "lineId": "kintetsu_minami_osaka",
    "number": 22,
    "name": "磐城",
    "nameKana": 'いわき',
    "nameEn": 'Iwaki',
    "lat": 34.511333,
    "lng": 135.710834,
    "transfers": [],
    "address": '奈良県葛城市長尾220-2',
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
    "id": "KFM-23",
    "stationNumber": "F23",
    "lineId": "kintetsu_minami_osaka",
    "number": 23,
    "name": "尺土",
    "nameKana": 'しゃくど',
    "nameEn": 'Shakudo',
    "lat": 34.508598,
    "lng": 135.721013,
    "transfers": [
      "近鉄御所線"
    ],
    "address": '奈良県葛城市尺土228',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'limited_exp'],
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
    "id": "KFM-24",
    "stationNumber": "F24",
    "lineId": "kintetsu_minami_osaka",
    "number": 24,
    "name": "高田市",
    "nameKana": 'たかだし',
    "nameEn": 'Takadashi',
    "lat": 34.506911,
    "lng": 135.742549,
    "transfers": [],
    "address": '奈良県大和高田市片塩町17',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'limited_exp'],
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
    "id": "KFM-25",
    "stationNumber": "F25",
    "lineId": "kintetsu_minami_osaka",
    "number": 25,
    "name": "浮孔",
    "nameKana": 'うきあな',
    "nameEn": 'Ukiana',
    "lat": 34.498201,
    "lng": 135.754559,
    "transfers": [],
    "address": '奈良県大和高田市大字田井11',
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
    "id": "KFM-26",
    "stationNumber": "F26",
    "lineId": "kintetsu_minami_osaka",
    "number": 26,
    "name": "坊城",
    "nameKana": 'ぼうじょう',
    "nameEn": 'Bojo',
    "lat": 34.493461,
    "lng": 135.765094,
    "transfers": [],
    "address": '奈良県橿原市東坊城町281-2',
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
    "id": "KFM-27",
    "stationNumber": "F27",
    "lineId": "kintetsu_minami_osaka",
    "number": 27,
    "name": "橿原神宮西口",
    "nameKana": 'かしはらじんぐうにしぐち',
    "nameEn": 'Kashiharajingū-Nishiguchi',
    "lat": 34.486091,
    "lng": 135.78162,
    "transfers": [],
    "address": '奈良県橿原市西池尻町376-2',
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
    "id": "KFM-28",
    "stationNumber": "F42",
    "lineId": "kintetsu_minami_osaka",
    "number": 28,
    "name": "橿原神宮前",
    "nameKana": 'かしはらじんぐうまえ',
    "nameEn": 'Kashiharajingu-mae',
    "lat": 34.483282,
    "lng": 135.793289,
    "transfers": [
      "近鉄橿原線",
      "近鉄吉野線"
    ],
    "address": '奈良県橿原市久米町618',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'section_exp', 'express', 'limited_exp'],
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
