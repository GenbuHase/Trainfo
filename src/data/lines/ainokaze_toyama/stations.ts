import type { Station } from '../../../types';

export const AINOKAZE_TOYAMA_STATIONS: Station[] = [
  {
    "id": "AKT-01",
    "lineId": "ainokaze_toyama",
    "number": 1,
    "name": "倶利伽羅",
    "nameKana": 'くりから',
    "nameEn": 'Kurikara',
    "lat": 36.672462,
    "lng": 136.791608,
    "transfers": [
      "IRいしかわ鉄道線"
    ],
    "address": '石川県河北郡津幡町字刈安レ150',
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
    "id": "AKT-02",
    "lineId": "ainokaze_toyama",
    "number": 2,
    "name": "石動",
    "nameKana": 'いするぎ',
    "nameEn": 'Isurugi',
    "lat": 36.672506,
    "lng": 136.865542,
    "transfers": [],
    "address": '富山県小矢部市石動町11-10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-03",
    "lineId": "ainokaze_toyama",
    "number": 3,
    "name": "福岡",
    "nameKana": 'ふくおか',
    "nameEn": 'Fukuoka',
    "lat": 36.708071,
    "lng": 136.931778,
    "transfers": [],
    "address": '富山県高岡市福岡町下蓑321',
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
    "id": "AKT-04",
    "lineId": "ainokaze_toyama",
    "number": 4,
    "name": "西高岡",
    "nameKana": 'にしたかおか',
    "nameEn": 'Nishi-Takaoka',
    "lat": 36.724277,
    "lng": 136.965002,
    "transfers": [],
    "address": '富山県高岡市立野319',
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
    "id": "AKT-05",
    "lineId": "ainokaze_toyama",
    "number": 5,
    "name": "高岡やぶなみ",
    "nameKana": 'たかおかやぶなみ',
    "nameEn": 'Takaoka-Yabunami',
    "lat": 36.737244,
    "lng": 136.988663,
    "transfers": [],
    "address": '富山県高岡市羽広32-3',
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
    "id": "AKT-06",
    "lineId": "ainokaze_toyama",
    "number": 6,
    "name": "高岡",
    "nameKana": 'たかおかえき',
    "nameEn": 'Takaoka',
    "lat": 36.741212,
    "lng": 137.014765,
    "transfers": [
      "JR城端線",
      "JR氷見線",
      "万葉線"
    ],
    "address": '富山県高岡市下関町6-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-07",
    "lineId": "ainokaze_toyama",
    "number": 7,
    "name": "越中大門",
    "nameKana": 'えっちゅうだいもん',
    "nameEn": 'Etchu-Daimon',
    "lat": 36.734488,
    "lng": 137.0548,
    "transfers": [],
    "address": '富山県射水市小島3050',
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
    "id": "AKT-08",
    "lineId": "ainokaze_toyama",
    "number": 8,
    "name": "小杉",
    "nameKana": 'こすぎ',
    "nameEn": 'Kosugi',
    "lat": 36.720683,
    "lng": 137.092718,
    "transfers": [],
    "address": '富山県射水市三ケ4156',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-09",
    "lineId": "ainokaze_toyama",
    "number": 9,
    "name": "呉羽",
    "nameKana": 'くれは',
    "nameEn": 'Kureha',
    "lat": 36.719141,
    "lng": 137.165772,
    "transfers": [],
    "address": '富山県富山市呉羽町1669',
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
    "id": "AKT-10",
    "lineId": "ainokaze_toyama",
    "number": 10,
    "name": "富山",
    "nameKana": 'とやま',
    "nameEn": 'Toyama',
    "lat": 36.701796,
    "lng": 137.213689,
    "transfers": [
      "JR北陸新幹線",
      "JR高山本線",
      "富山地方鉄道本線",
      "富山地方鉄道富山軌道線",
      "富山地方鉄道富山港線"
    ],
    "address": '富山県富山市明輪町1-225',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-11",
    "lineId": "ainokaze_toyama",
    "number": 11,
    "name": "新富山口",
    "nameKana": 'しんとやまぐち',
    "nameEn": 'Shin-Toyamaguchi',
    "lat": 36.719744,
    "lng": 137.240445,
    "transfers": [],
    "address": '富山県富山市下冨居2丁目1-3',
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
    "id": "AKT-12",
    "lineId": "ainokaze_toyama",
    "number": 12,
    "name": "東富山",
    "nameKana": 'ひがしとやま',
    "nameEn": 'Higashi-Toyama',
    "lat": 36.741275,
    "lng": 137.249075,
    "transfers": [],
    "address": '富山県富山市東富山寿町3丁目17-53',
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
    "id": "AKT-13",
    "lineId": "ainokaze_toyama",
    "number": 13,
    "name": "水橋",
    "nameKana": 'みずはし',
    "nameEn": 'Mizuhashi',
    "lat": 36.743453,
    "lng": 137.298309,
    "transfers": [],
    "address": '富山県富山市水橋伊勢屋592',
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
    "id": "AKT-14",
    "lineId": "ainokaze_toyama",
    "number": 14,
    "name": "滑川",
    "nameKana": 'なめりかわ',
    "nameEn": 'Namerikawa',
    "lat": 36.769212,
    "lng": 137.348801,
    "transfers": [],
    "address": '富山県滑川市辰野660-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-15",
    "lineId": "ainokaze_toyama",
    "number": 15,
    "name": "東滑川",
    "nameKana": 'ひがしなめりかわ',
    "nameEn": 'Higashi-​Namerikawa',
    "lat": 36.788314,
    "lng": 137.37861,
    "transfers": [],
    "address": '富山県滑川市中村1512',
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
    "id": "AKT-16",
    "lineId": "ainokaze_toyama",
    "number": 16,
    "name": "魚津",
    "nameKana": 'うおづ',
    "nameEn": 'Uozu',
    "lat": 36.826444,
    "lng": 137.405773,
    "transfers": [
      "富山地方鉄道本線"
    ],
    "address": '富山県魚津市釈迦堂1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-17",
    "lineId": "ainokaze_toyama",
    "number": 17,
    "name": "黒部",
    "nameKana": 'くろべ',
    "nameEn": 'Kurobe',
    "lat": 36.87017,
    "lng": 137.4341,
    "transfers": [],
    "address": '富山県黒部市天神新5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-18",
    "lineId": "ainokaze_toyama",
    "number": 18,
    "name": "生地",
    "nameKana": 'いくじ',
    "nameEn": 'Ikuji',
    "lat": 36.905835,
    "lng": 137.426516,
    "transfers": [],
    "address": '富山県黒部市吉田4303',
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
    "id": "AKT-19",
    "lineId": "ainokaze_toyama",
    "number": 19,
    "name": "西入善",
    "nameKana": 'にしにゅうぜん',
    "nameEn": 'Nishi-Nyuzen',
    "lat": 36.930164,
    "lng": 137.459103,
    "transfers": [],
    "address": '富山県下新川郡入善町下飯野新392-2',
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
    "id": "AKT-20",
    "lineId": "ainokaze_toyama",
    "number": 20,
    "name": "入善",
    "nameKana": 'にゅうぜん',
    "nameEn": 'Nyuzen',
    "lat": 36.941481,
    "lng": 137.499706,
    "transfers": [],
    "address": '富山県下新川郡入善町入膳6987-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-21",
    "lineId": "ainokaze_toyama",
    "number": 21,
    "name": "泊",
    "nameKana": 'とまり',
    "nameEn": 'Tomari',
    "lat": 36.951806,
    "lng": 137.555752,
    "transfers": [],
    "address": '富山県下新川郡朝日町平柳631',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "AKT-22",
    "lineId": "ainokaze_toyama",
    "number": 22,
    "name": "越中宮崎",
    "nameKana": 'えっちゅうみやざき',
    "nameEn": 'Etchu-Miyazaki',
    "lat": 36.973709,
    "lng": 137.598757,
    "transfers": [],
    "address": '富山県下新川郡朝日町宮崎3239',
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
    "id": "AKT-23",
    "lineId": "ainokaze_toyama",
    "number": 23,
    "name": "市振",
    "nameKana": 'いちぶり',
    "nameEn": 'Ichiburi',
    "lat": 36.980446,
    "lng": 137.650215,
    "transfers": [
      "えちごトキめき鉄道日本海ひすいライン"
    ],
    "address": '新潟県糸魚川市大字市振910-3',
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
