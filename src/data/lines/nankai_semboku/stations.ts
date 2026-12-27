import type { Station } from '../../../types';

export const NANKAI_SEMBOKU_STATIONS: Station[] = [
  {
    "id": "NKSB-01",
    "stationNumber": "NK59",
    "lineId": "nankai_semboku",
    "number": 1,
    "name": "中百舌鳥",
    "nameKana": 'なかもず',
    "nameEn": 'Nakamozu',
    "lat": 34.556272,
    "lng": 135.504395,
    "transfers": [
      "南海高野線",
      "Osaka Metro御堂筋線"
    ],
    "address": '大阪府堺市北区中百舌鳥町2丁196',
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
    "id": "NKSB-02",
    "stationNumber": "NK88",
    "lineId": "nankai_semboku",
    "number": 2,
    "name": "深井",
    "nameKana": 'ふかい',
    "nameEn": 'Fukai',
    "lat": 34.530368,
    "lng": 135.497546,
    "transfers": [],
    "address": '大阪府堺市中区深井沢町3290',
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
    "id": "NKSB-03",
    "stationNumber": "NK89",
    "lineId": "nankai_semboku",
    "number": 3,
    "name": "泉ケ丘",
    "nameKana": 'いずみがおか',
    "nameEn": 'Izumigaoka',
    "lat": 34.497172,
    "lng": 135.511693,
    "transfers": [],
    "address": '大阪府堺市南区竹城台1丁1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "NKSB-04",
    "stationNumber": "NK90",
    "lineId": "nankai_semboku",
    "number": 4,
    "name": "栂・美木多",
    "nameKana": 'とがみきた',
    "nameEn": 'Toga-Mikita',
    "lat": 34.48511,
    "lng": 135.490315,
    "transfers": [],
    "address": '大阪府堺市南区桃山台2丁1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "NKSB-05",
    "stationNumber": "NK91",
    "lineId": "nankai_semboku",
    "number": 5,
    "name": "光明池",
    "nameKana": 'こうみょういけ',
    "nameEn": 'Komyoike',
    "lat": 34.474539,
    "lng": 135.475382,
    "transfers": [],
    "address": '大阪府堺市南区新檜尾台2丁1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "NKSB-06",
    "stationNumber": "NK92",
    "lineId": "nankai_semboku",
    "number": 6,
    "name": "和泉中央",
    "nameKana": 'いずみちゅうおう',
    "nameEn": 'Izumichuo',
    "lat": 34.46136,
    "lng": 135.456243,
    "transfers": [],
    "address": '大阪府和泉市いぶき野5丁目',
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
