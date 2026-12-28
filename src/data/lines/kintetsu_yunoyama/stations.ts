import type { Station } from '../../../types';

export const KINTETSU_YUNOYAMA_STATIONS: Station[] = [
  {
    "id": "KKY-01",
    "stationNumber": "K21",
    "lineId": "kintetsu_yunoyama",
    "number": 1,
    "name": "近鉄四日市",
    "nameKana": 'きんてつよっかいち',
    "nameEn": 'Kintetsu-Yokkaichi',
    "lat": 34.967059,
    "lng": 136.618629,
    "transfers": [
      "近鉄名古屋線",
      "四日市あすなろう鉄道内部線"
    ],
    "address": '三重県四日市市安島1丁目1-56',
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
    "id": "KKY-02",
    "stationNumber": "K22",
    "lineId": "kintetsu_yunoyama",
    "number": 2,
    "name": "中川原",
    "nameKana": 'なかがわら',
    "nameEn": 'Nakagawara',
    "lat": 34.969335,
    "lng": 136.603231,
    "transfers": [],
    "address": '三重県四日市市中川原2丁目2-14',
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
    "id": "KKY-03",
    "stationNumber": "K23",
    "lineId": "kintetsu_yunoyama",
    "number": 3,
    "name": "伊勢松本",
    "nameKana": 'いせまつもと',
    "nameEn": 'Ise-Matsumoto',
    "lat": 34.969815,
    "lng": 136.590593,
    "transfers": [],
    "address": '三重県四日市市松本3丁目3-8',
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
    "id": "KKY-04",
    "stationNumber": "K24",
    "lineId": "kintetsu_yunoyama",
    "number": 4,
    "name": "伊勢川島",
    "nameKana": 'いせかわしま',
    "nameEn": 'Ise-Kawashima',
    "lat": 34.977632,
    "lng": 136.566736,
    "transfers": [],
    "address": '三重県四日市市川島町字川原1052',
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
    "id": "KKY-05",
    "stationNumber": "K25",
    "lineId": "kintetsu_yunoyama",
    "number": 5,
    "name": "高角",
    "nameKana": 'たかつの',
    "nameEn": 'Takatsuno',
    "lat": 34.983525,
    "lng": 136.554206,
    "transfers": [],
    "address": '三重県四日市市高角町字境田2193-4',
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
    "id": "KKY-06",
    "stationNumber": "K26",
    "lineId": "kintetsu_yunoyama",
    "number": 6,
    "name": "桜",
    "nameKana": 'さくら',
    "nameEn": 'Sakura',
    "lat": 34.996574,
    "lng": 136.541649,
    "transfers": [],
    "address": '三重県四日市市智積町字武佐412-1',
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
    "id": "KKY-07",
    "stationNumber": "K27",
    "lineId": "kintetsu_yunoyama",
    "number": 7,
    "name": "菰野",
    "nameKana": 'こもの',
    "nameEn": 'Komono',
    "lat": 35.008643,
    "lng": 136.517752,
    "transfers": [],
    "address": '三重県三重郡菰野町大字菰野字辰巳野892',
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
    "id": "KKY-08",
    "stationNumber": "K28",
    "lineId": "kintetsu_yunoyama",
    "number": 8,
    "name": "中菰野",
    "nameKana": 'なかこもの',
    "nameEn": 'Naka-Komono',
    "lat": 35.012298,
    "lng": 136.504333,
    "transfers": [],
    "address": '三重県三重郡菰野町大字菰野字杉の木2189',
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
    "id": "KKY-09",
    "stationNumber": "K29",
    "lineId": "kintetsu_yunoyama",
    "number": 9,
    "name": "大羽根園",
    "nameKana": 'おおばねえん',
    "nameEn": 'Obaneen',
    "lat": 35.012586,
    "lng": 136.494455,
    "transfers": [],
    "address": '三重県三重郡菰野町大字菰野字野中3928-6',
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
    "id": "KKY-10",
    "stationNumber": "K30",
    "lineId": "kintetsu_yunoyama",
    "number": 10,
    "name": "湯の山温泉",
    "nameKana": 'ゆのやまおんせん',
    "nameEn": 'Yunoyama-Onsen',
    "lat": 35.011795,
    "lng": 136.474034,
    "transfers": [],
    "address": '三重県三重郡菰野町大字菰野字募4852-2',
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
