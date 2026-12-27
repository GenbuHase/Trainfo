import type { Station } from '../../../types';

export const MEITETSU_HIROMI_STATIONS: Station[] = [
  {
    "id": "HM-01",
    "stationNumber": "IY15",
    "lineId": "meitetsu_hiromi",
    "number": 1,
    "name": "犬山",
    "nameKana": 'いぬやま',
    "nameEn": 'Inuyama',
    "lat": 35.380286,
    "lng": 136.945798,
    "transfers": [
      "名鉄犬山線",
      "名鉄小牧線"
    ],
    "address": '愛知県犬山市大字犬山字富士見町14番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'mu_sky'],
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
    "id": "HM-02",
    "stationNumber": "HM01",
    "lineId": "meitetsu_hiromi",
    "number": 2,
    "name": "富岡前",
    "nameKana": 'とみおかまえ',
    "nameEn": 'Tomioka-mae',
    "lat": 35.379431,
    "lng": 136.961771,
    "transfers": [],
    "address": '愛知県犬山市大字富岡字株池127番地3',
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
    "id": "HM-03",
    "stationNumber": "HM02",
    "lineId": "meitetsu_hiromi",
    "number": 3,
    "name": "善師野",
    "nameKana": 'ぜんじの',
    "nameEn": 'Zenjino',
    "lat": 35.389609,
    "lng": 136.97968,
    "transfers": [],
    "address": '愛知県犬山市大字善師野字真土4番地2',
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
    "id": "HM-04",
    "stationNumber": "HM03",
    "lineId": "meitetsu_hiromi",
    "number": 4,
    "name": "西可児",
    "nameKana": 'にしかに',
    "nameEn": 'Nishi Kani',
    "lat": 35.404821,
    "lng": 137.010789,
    "transfers": [],
    "address": '岐阜県可児市帷子新町二丁目26番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'mu_sky'],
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
    "id": "HM-05",
    "stationNumber": "HM04",
    "lineId": "meitetsu_hiromi",
    "number": 5,
    "name": "可児川",
    "nameKana": 'かにがわ',
    "nameEn": 'Kanigawa',
    "lat": 35.418434,
    "lng": 137.018344,
    "transfers": [],
    "address": '岐阜県可児市土田1356-7',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'mu_sky'],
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
    "id": "HM-06",
    "stationNumber": "HM05",
    "lineId": "meitetsu_hiromi",
    "number": 6,
    "name": "日本ライン今渡",
    "nameKana": 'にほんらいんいまわたり',
    "nameEn": 'Nihonrain-Imawatari',
    "lat": 35.432329,
    "lng": 137.036783,
    "transfers": [],
    "address": '岐阜県可児市今渡406番地2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'mu_sky'],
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
    "id": "HM-07",
    "stationNumber": "HM06",
    "lineId": "meitetsu_hiromi",
    "number": 7,
    "name": "新可児",
    "nameKana": 'しんかに',
    "nameEn": 'Shin-Kani',
    "lat": 35.423079,
    "lng": 137.055607,
    "transfers": [
      "JR太多線"
    ],
    "address": '岐阜県可児市下恵土1丁目107',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'mu_sky'],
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
    "id": "HM-08",
    "stationNumber": "HM07",
    "lineId": "meitetsu_hiromi",
    "number": 8,
    "name": "明智",
    "nameKana": 'あけち',
    "nameEn": 'Akechi',
    "lat": 35.433194,
    "lng": 137.087472,
    "transfers": [],
    "address": '岐阜県可児市平貝戸26番地4',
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
    "id": "HM-09",
    "stationNumber": "HM08",
    "lineId": "meitetsu_hiromi",
    "number": 9,
    "name": "顔戸",
    "nameKana": 'ごうど',
    "nameEn": 'Gōdo',
    "lat": 35.434428,
    "lng": 137.105136,
    "transfers": [],
    "address": '岐阜県可児郡御嵩町顔戸318番地3',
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
    "id": "HM-10",
    "stationNumber": "HM09",
    "lineId": "meitetsu_hiromi",
    "number": 10,
    "name": "御嵩口",
    "nameKana": 'みたけぐち',
    "nameEn": 'Mitakeguchi',
    "lat": 35.431438,
    "lng": 137.121699,
    "transfers": [],
    "address": '岐阜県可児郡御嵩町中473番地',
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
    "id": "HM-11",
    "stationNumber": "HM10",
    "lineId": "meitetsu_hiromi",
    "number": 11,
    "name": "御嵩",
    "nameKana": 'みたけ',
    "nameEn": 'Mitake',
    "lat": 35.429721,
    "lng": 137.127939,
    "transfers": [],
    "address": '岐阜県可児郡御嵩町中2302-2',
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
