import type { Station } from '../../../types';

export const MEITETSU_TSUSHIMA_STATIONS: Station[] = [
  {
    "id": "TB-01",
    "stationNumber": "NH42",
    "lineId": "meitetsu_tsushima",
    "number": 1,
    "name": "須ヶ口",
    "nameKana": 'すかぐち',
    "nameEn": 'Sukaguchi',
    "lat": 35.19881,
    "lng": 136.846098,
    "transfers": [
      "名鉄名古屋本線"
    ],
    "address": '愛知県清須市須ヶ口1725番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "TB-02",
    "stationNumber": "TB01",
    "lineId": "meitetsu_tsushima",
    "number": 2,
    "name": "甚目寺",
    "nameKana": 'じもくじ',
    "nameEn": 'Jimokuji',
    "lat": 35.196009,
    "lng": 136.825537,
    "transfers": [],
    "address": '愛知県あま市甚目寺郷浦35',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "TB-03",
    "stationNumber": "TB02",
    "lineId": "meitetsu_tsushima",
    "number": 3,
    "name": "七宝",
    "nameKana": 'しっぽう',
    "nameEn": 'Shippō',
    "lat": 35.19584,
    "lng": 136.80666,
    "transfers": [],
    "address": '愛知県あま市七宝町沖ノ島返上地82番地1',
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
    "id": "TB-04",
    "stationNumber": "TB03",
    "lineId": "meitetsu_tsushima",
    "number": 4,
    "name": "木田",
    "nameKana": 'きだ',
    "nameEn": 'Kida',
    "lat": 35.195338,
    "lng": 136.787701,
    "transfers": [],
    "address": '愛知県あま市木田道下54-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "TB-05",
    "stationNumber": "TB04",
    "lineId": "meitetsu_tsushima",
    "number": 5,
    "name": "青塚",
    "nameKana": 'あおつか',
    "nameEn": 'Aotsuka',
    "lat": 35.19865,
    "lng": 136.767626,
    "transfers": [],
    "address": '愛知県津島市青塚町一丁目90番地',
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
    "id": "TB-06",
    "stationNumber": "TB05",
    "lineId": "meitetsu_tsushima",
    "number": 6,
    "name": "勝幡",
    "nameKana": 'しょばた',
    "nameEn": 'Shobata',
    "lat": 35.19522,
    "lng": 136.750155,
    "transfers": [],
    "address": '愛知県愛西市勝幡町五俵入2266-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "TB-07",
    "stationNumber": "TB06",
    "lineId": "meitetsu_tsushima",
    "number": 7,
    "name": "藤浪",
    "nameKana": 'ふじなみ',
    "nameEn": 'Fujinami',
    "lat": 35.188907,
    "lng": 136.738973,
    "transfers": [],
    "address": '愛知県愛西市諏訪町中島367番地',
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
    "id": "TB-08",
    "stationNumber": "TB07",
    "lineId": "meitetsu_tsushima",
    "number": 8,
    "name": "津島",
    "nameKana": 'つしま',
    "nameEn": 'Tsushima',
    "lat": 35.178222,
    "lng": 136.731146,
    "transfers": [
      "名鉄尾西線"
    ],
    "address": '愛知県津島市錦町1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
