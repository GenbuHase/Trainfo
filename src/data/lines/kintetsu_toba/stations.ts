import type { Station } from '../../../types';

export const KINTETSU_TOBA_STATIONS: Station[] = [
  {
    "id": "KMT-01",
    "stationNumber": "M74",
    "lineId": "kintetsu_toba",
    "number": 1,
    "name": "宇治山田",
    "nameKana": 'うじやまだ',
    "nameEn": 'Ujiyamada',
    "lat": 34.488225,
    "lng": 136.713866,
    "transfers": [
      "近鉄山田線"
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
  },
  {
    "id": "KMT-02",
    "stationNumber": "M75",
    "lineId": "kintetsu_toba",
    "number": 2,
    "name": "五十鈴川",
    "nameKana": 'いすずがわ',
    "nameEn": 'Isuzugawa',
    "lat": 34.476502,
    "lng": 136.727173,
    "transfers": [],
    "address": '三重県伊勢市中村町325',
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
    "id": "KMT-03",
    "stationNumber": "M76",
    "lineId": "kintetsu_toba",
    "number": 3,
    "name": "朝熊",
    "nameKana": 'あさま',
    "nameEn": 'Asama',
    "lat": 34.477233,
    "lng": 136.758025,
    "transfers": [],
    "address": '三重県伊勢市朝熊町小坊山1486',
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
    "id": "KMT-04",
    "stationNumber": "M77",
    "lineId": "kintetsu_toba",
    "number": 4,
    "name": "池の浦",
    "nameKana": 'いけのうら',
    "nameEn": 'Ikenoura',
    "lat": 34.479229,
    "lng": 136.818646,
    "transfers": [],
    "address": '三重県鳥羽市堅神町字宮の前783',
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
    "id": "KMT-05",
    "stationNumber": "M78",
    "lineId": "kintetsu_toba",
    "number": 5,
    "name": "鳥羽",
    "nameKana": 'とば',
    "nameEn": 'Toba',
    "lat": 34.486817,
    "lng": 136.84258,
    "transfers": [
      "JR参宮線",
      "近鉄志摩線"
    ],
    "address": '三重県鳥羽市鳥羽一丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
