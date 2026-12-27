import type { Station } from '../../../types';

export const MEITETSU_NISHIO_STATIONS: Station[] = [
  {
    "id": "GN-01",
    "stationNumber": "NH17",
    "lineId": "meitetsu_nishio",
    "number": 1,
    "name": "新安城",
    "nameKana": 'しんあんじょう',
    "nameEn": 'Shin-Anjō',
    "lat": 34.987094,
    "lng": 137.085284,
    "transfers": [
      "名鉄名古屋本線"
    ],
    "address": '愛知県安城市東栄町1丁目1-5',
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
    "id": "GN-02",
    "stationNumber": "GN01",
    "lineId": "meitetsu_nishio",
    "number": 2,
    "name": "北安城",
    "nameKana": 'きたあんじょう',
    "nameEn": 'Kita Anjō',
    "lat": 34.964769,
    "lng": 137.0921,
    "transfers": [],
    "address": '愛知県安城市新田町新栄1番地',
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
    "id": "GN-03",
    "stationNumber": "GN02",
    "lineId": "meitetsu_nishio",
    "number": 3,
    "name": "南安城",
    "nameKana": 'みなみあんじょう',
    "nameEn": 'Minami Anjō',
    "lat": 34.952092,
    "lng": 137.092557,
    "transfers": [],
    "address": '愛知県安城市安城町的場41番地2',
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
    "id": "GN-04",
    "stationNumber": "GN03",
    "lineId": "meitetsu_nishio",
    "number": 4,
    "name": "碧海古井",
    "nameKana": 'へきかいふるい',
    "nameEn": 'Hekikai Furui',
    "lat": 34.937025,
    "lng": 137.090799,
    "transfers": [],
    "address": '愛知県安城市古井町大久後4番地5',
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
    "id": "GN-05",
    "stationNumber": "GN04",
    "lineId": "meitetsu_nishio",
    "number": 5,
    "name": "堀内公園",
    "nameKana": 'ほりうちこうえん',
    "nameEn": 'Horiuchikōen',
    "lat": 34.92745,
    "lng": 137.08967,
    "transfers": [],
    "address": '愛知県安城市堀内町前山92',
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
    "id": "GN-06",
    "stationNumber": "GN05",
    "lineId": "meitetsu_nishio",
    "number": 6,
    "name": "桜井",
    "nameKana": 'さくらい',
    "nameEn": 'Sakurai',
    "lat": 34.918045,
    "lng": 137.088284,
    "transfers": [],
    "address": '愛知県安城市桜井町桜西一丁目18-7',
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
    "id": "GN-07",
    "stationNumber": "GN06",
    "lineId": "meitetsu_nishio",
    "number": 7,
    "name": "南桜井",
    "nameKana": 'みなみさくらい',
    "nameEn": 'Minamisakurai',
    "lat": 34.90617,
    "lng": 137.077106,
    "transfers": [],
    "address": '愛知県安城市小川町水遣23',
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
    "id": "GN-08",
    "stationNumber": "GN07",
    "lineId": "meitetsu_nishio",
    "number": 8,
    "name": "米津",
    "nameKana": 'よねづ',
    "nameEn": 'Yonezu',
    "lat": 34.893104,
    "lng": 137.061175,
    "transfers": [],
    "address": '愛知県西尾市米津町仲之畑1番地1',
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
    "id": "GN-09",
    "stationNumber": "GN08",
    "lineId": "meitetsu_nishio",
    "number": 9,
    "name": "桜町前",
    "nameKana": 'さくらまちまえ',
    "nameEn": 'Sakuramachi-mae',
    "lat": 34.880169,
    "lng": 137.062485,
    "transfers": [],
    "address": '愛知県西尾市緑町4丁目28',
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
    "id": "GN-10",
    "stationNumber": "GN09",
    "lineId": "meitetsu_nishio",
    "number": 10,
    "name": "西尾口",
    "nameKana": 'にしおぐち',
    "nameEn": 'Nishioguchi',
    "lat": 34.87053,
    "lng": 137.062583,
    "transfers": [],
    "address": '愛知県西尾市寄住町柴草7番地3',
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
    "id": "GN-11",
    "stationNumber": "GN10",
    "lineId": "meitetsu_nishio",
    "number": 11,
    "name": "西尾",
    "nameKana": 'にしお',
    "nameEn": 'Nishio',
    "lat": 34.863878,
    "lng": 137.057818,
    "transfers": [],
    "address": '愛知県西尾市住吉町四丁目18番地',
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
    "id": "GN-12",
    "stationNumber": "GN11",
    "lineId": "meitetsu_nishio",
    "number": 12,
    "name": "福地",
    "nameKana": 'ふくち',
    "nameEn": 'Fukuichi',
    "lat": 34.844324,
    "lng": 137.04858,
    "transfers": [],
    "address": '愛知県西尾市川口町松原28',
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
    "id": "GN-13",
    "stationNumber": "GN12",
    "lineId": "meitetsu_nishio",
    "number": 13,
    "name": "上横須賀",
    "nameKana": 'かみよこすか',
    "nameEn": 'Kamiyokosuka',
    "lat": 34.83019,
    "lng": 137.072134,
    "transfers": [],
    "address": '愛知県西尾市吉良町上横須賀宮前60番地2',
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
    "id": "GN-14",
    "stationNumber": "GN13",
    "lineId": "meitetsu_nishio",
    "number": 14,
    "name": "吉良吉田",
    "nameKana": 'きらよしだ',
    "nameEn": 'Kira Yoshida',
    "lat": 34.793919,
    "lng": 137.070983,
    "transfers": [
      "名鉄蒲郡線"
    ],
    "address": '愛知県西尾市吉良町吉田船戸5',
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
