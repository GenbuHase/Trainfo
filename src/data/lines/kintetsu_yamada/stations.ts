import type { Station } from '../../../types';

export const KINTETSU_YAMADA_STATIONS: Station[] = [
  {
    "id": "KMY-01",
    "stationNumber": "M61",
    "lineId": "kintetsu_yamada",
    "number": 1,
    "name": "伊勢中川",
    "nameKana": 'いせなかがわ',
    "nameEn": 'Ise-Nakagawa',
    "lat": 34.635257,
    "lng": 136.478023,
    "transfers": [
      "近鉄大阪線",
      "近鉄名古屋線"
    ],
    "address": '三重県松阪市嬉野中川新町1丁目93',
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
  },
  {
    "id": "KMY-02",
    "stationNumber": "M62",
    "lineId": "kintetsu_yamada",
    "number": 2,
    "name": "伊勢中原",
    "nameKana": 'いせなかはら',
    "nameEn": 'Ise-Nakahara',
    "lat": 34.614842,
    "lng": 136.497665,
    "transfers": [],
    "address": '三重県松阪市嬉野津屋城町1455',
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
    "id": "KMY-03",
    "stationNumber": "M63",
    "lineId": "kintetsu_yamada",
    "number": 3,
    "name": "松ヶ崎",
    "nameKana": 'まつがさき',
    "nameEn": 'Matsugasaki',
    "lat": 34.596688,
    "lng": 136.518661,
    "transfers": [],
    "address": '三重県松阪市久米町1274-2',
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
    "id": "KMY-04",
    "stationNumber": "M64",
    "lineId": "kintetsu_yamada",
    "number": 4,
    "name": "松阪",
    "nameKana": 'まつさか',
    "nameEn": 'Matsusaka',
    "lat": 34.577022,
    "lng": 136.536447,
    "transfers": [
      "JR紀勢本線（亀山～新宮）",
      "JR名松線"
    ],
    "address": '三重県松阪市京町',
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
    "id": "KMY-05",
    "stationNumber": "M65",
    "lineId": "kintetsu_yamada",
    "number": 5,
    "name": "東松阪",
    "nameKana": 'ひがしまつさか',
    "nameEn": 'Higashi-Matsusaka',
    "lat": 34.565273,
    "lng": 136.546296,
    "transfers": [],
    "address": '三重県松阪市大津町字久地353-1',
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
    "id": "KMY-06",
    "stationNumber": "M66",
    "lineId": "kintetsu_yamada",
    "number": 6,
    "name": "櫛田",
    "nameKana": 'くしだ',
    "nameEn": 'Kushida',
    "lat": 34.548904,
    "lng": 136.582872,
    "transfers": [],
    "address": '三重県松阪市豊原町1131-5',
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
    "id": "KMY-07",
    "stationNumber": "M67",
    "lineId": "kintetsu_yamada",
    "number": 7,
    "name": "漕代",
    "nameKana": 'こいしろ',
    "nameEn": 'Koishiro',
    "lat": 34.540917,
    "lng": 136.601167,
    "transfers": [],
    "address": '三重県松阪市稲木町1108-5',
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
    "id": "KMY-08",
    "stationNumber": "M68",
    "lineId": "kintetsu_yamada",
    "number": 8,
    "name": "斎宮",
    "nameKana": 'さいくう',
    "nameEn": 'Saigu',
    "lat": 34.537837,
    "lng": 136.615522,
    "transfers": [],
    "address": '三重県多気郡明和町大字斎宮3043-3',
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
    "id": "KMY-09",
    "stationNumber": "M69",
    "lineId": "kintetsu_yamada",
    "number": 9,
    "name": "明星",
    "nameKana": 'みょうじょう',
    "nameEn": 'Myojo',
    "lat": 34.531433,
    "lng": 136.642494,
    "transfers": [],
    "address": '三重県多気郡明和町大字明星2564',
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
    "id": "KMY-10",
    "stationNumber": "M70",
    "lineId": "kintetsu_yamada",
    "number": 10,
    "name": "明野",
    "nameKana": 'あけの',
    "nameEn": 'Akeno',
    "lat": 34.521526,
    "lng": 136.668711,
    "transfers": [],
    "address": '三重県伊勢市小俣町明野1183',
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
    "id": "KMY-11",
    "stationNumber": "M71",
    "lineId": "kintetsu_yamada",
    "number": 11,
    "name": "小俣",
    "nameKana": 'おばた',
    "nameEn": 'Obata',
    "lat": 34.512765,
    "lng": 136.684963,
    "transfers": [],
    "address": '三重県伊勢市小俣町元町8254-5',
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
    "id": "KMY-12",
    "stationNumber": "M72",
    "lineId": "kintetsu_yamada",
    "number": 12,
    "name": "宮町",
    "nameKana": 'みやまち',
    "nameEn": 'Miyamachi',
    "lat": 34.497845,
    "lng": 136.698532,
    "transfers": [],
    "address": '三重県伊勢市御薗町高向686',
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
    "id": "KMY-13",
    "stationNumber": "M73",
    "lineId": "kintetsu_yamada",
    "number": 13,
    "name": "伊勢市",
    "nameKana": 'いせし',
    "nameEn": 'Iseshi',
    "lat": 34.492005,
    "lng": 136.710371,
    "transfers": [
      "JR参宮線"
    ],
    "address": '三重県伊勢市吹上一丁目',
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
    "id": "KMY-14",
    "stationNumber": "M74",
    "lineId": "kintetsu_yamada",
    "number": 14,
    "name": "宇治山田",
    "nameKana": 'うじやまだ',
    "nameEn": 'Ujiyamada',
    "lat": 34.488225,
    "lng": 136.713866,
    "transfers": [
      "近鉄鳥羽線"
    ],
    "address": '三重県伊勢市岩渕2丁目1-43',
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
