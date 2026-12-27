import type { Station } from '../../../types';

export const KEIHAN_UJI_STATIONS: Station[] = [
  {
    "id": "KHU-01",
    "stationNumber": "KH28",
    "lineId": "keihan_uji",
    "number": 1,
    "name": "中書島",
    "nameKana": 'ちゅうしょじま',
    "nameEn": 'Chushojima',
    "lat": 34.926777,
    "lng": 135.760152,
    "transfers": [
      "京阪本線"
    ],
    "address": '京都府京都市伏見区葭島矢倉町59',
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
    "id": "KHU-02",
    "stationNumber": "KH71",
    "lineId": "keihan_uji",
    "number": 2,
    "name": "観月橋",
    "nameKana": 'かんげつきょう',
    "nameEn": 'Kangetsukyo',
    "lat": 34.928015,
    "lng": 135.768502,
    "transfers": [],
    "address": '京都府京都市伏見区豊後橋町761',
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
    "id": "KHU-03",
    "stationNumber": "KH72",
    "lineId": "keihan_uji",
    "number": 3,
    "name": "桃山南口",
    "nameKana": 'ももやまみなみぐち',
    "nameEn": 'Momoyama-minamiguchi',
    "lat": 34.931035,
    "lng": 135.783727,
    "transfers": [],
    "address": '京都府京都市伏見区桃山町丹後11',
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
    "id": "KHU-04",
    "stationNumber": "KH73",
    "lineId": "keihan_uji",
    "number": 4,
    "name": "六地蔵",
    "nameKana": 'ろくじぞう',
    "nameEn": 'Rokujizo',
    "lat": 34.931969,
    "lng": 135.793346,
    "transfers": [
      "JR奈良線",
      "京都市営地下鉄東西線"
    ],
    "address": '京都府宇治市六地藏',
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
    "id": "KHU-05",
    "stationNumber": "KH74",
    "lineId": "keihan_uji",
    "number": 5,
    "name": "木幡",
    "nameKana": 'こはた',
    "nameEn": 'Kohata',
    "lat": 34.926005,
    "lng": 135.796088,
    "transfers": [],
    "address": '京都府宇治市木幡',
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
    "id": "KHU-06",
    "stationNumber": "KH75",
    "lineId": "keihan_uji",
    "number": 6,
    "name": "黄檗",
    "nameKana": 'おうばく',
    "nameEn": 'Obaku',
    "lat": 34.914199,
    "lng": 135.802874,
    "transfers": [],
    "address": '京都府宇治市五ケ庄',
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
    "id": "KHU-07",
    "stationNumber": "KH76",
    "lineId": "keihan_uji",
    "number": 7,
    "name": "三室戸",
    "nameKana": 'みむろど',
    "nameEn": 'Mimurodo',
    "lat": 34.898851,
    "lng": 135.806288,
    "transfers": [],
    "address": '京都府宇治市莵道田中15',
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
    "id": "KHU-08",
    "stationNumber": "KH77",
    "lineId": "keihan_uji",
    "number": 8,
    "name": "宇治",
    "nameKana": 'うじ',
    "nameEn": 'Uji',
    "lat": 34.894851,
    "lng": 135.806384,
    "transfers": [],
    "address": '京都府宇治市宇治',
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
