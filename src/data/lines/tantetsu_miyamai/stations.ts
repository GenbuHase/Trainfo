import type { Station } from '../../../types';

export const TANTETSU_MIYAMAI_STATIONS: Station[] = [
  {
    "id": "KTR-M-01",
    "stationNumber": "M08",
    "lineId": "tantetsu_miyamai",
    "number": 1,
    "name": "西舞鶴",
    "nameKana": 'にしまいづる',
    "nameEn": 'Nishi-Maizuru',
    "lat": 35.44168,
    "lng": 135.330532,
    "transfers": [
      "JR舞鶴線"
    ],
    "address": '京都府舞鶴市字伊佐津',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
    "id": "KTR-M-02",
    "stationNumber": "M09",
    "lineId": "tantetsu_miyamai",
    "number": 2,
    "name": "四所",
    "nameKana": 'ししょ',
    "nameEn": 'Shisho',
    "lat": 35.446308,
    "lng": 135.290279,
    "transfers": [],
    "address": '京都府舞鶴市字上福井1222-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "KTR-M-03",
    "stationNumber": "M10",
    "lineId": "tantetsu_miyamai",
    "number": 3,
    "name": "東雲",
    "nameKana": 'しののめ',
    "nameEn": 'Shinonome',
    "lat": 35.474905,
    "lng": 135.285014,
    "transfers": [],
    "address": '京都府舞鶴市字水間257-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "KTR-M-04",
    "stationNumber": "M11",
    "lineId": "tantetsu_miyamai",
    "number": 4,
    "name": "丹後神崎",
    "nameKana": 'たんごかんざき',
    "nameEn": 'Tango-Kanzaki',
    "lat": 35.506868,
    "lng": 135.29368,
    "transfers": [],
    "address": '京都府舞鶴市字油江109-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "KTR-M-05",
    "stationNumber": "M12",
    "lineId": "tantetsu_miyamai",
    "number": 5,
    "name": "丹後由良",
    "nameKana": 'たんごゆら',
    "nameEn": 'Tango-Yura',
    "lat": 35.515864,
    "lng": 135.279398,
    "transfers": [],
    "address": '京都府宮津市字由良2048-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "KTR-M-06",
    "stationNumber": "M13",
    "lineId": "tantetsu_miyamai",
    "number": 6,
    "name": "栗田",
    "nameKana": 'くんだ',
    "nameEn": 'Kunda',
    "lat": 35.543786,
    "lng": 135.235256,
    "transfers": [],
    "address": '京都府宮津市字上司384-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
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
    "id": "KTR-M-07",
    "stationNumber": "M14",
    "lineId": "tantetsu_miyamai",
    "number": 7,
    "name": "宮津",
    "nameKana": 'みやづ',
    "nameEn": 'Miyazu',
    "lat": 35.53425,
    "lng": 135.199734,
    "transfers": [
      "京都丹後鉄道宮福線",
      "京都丹後鉄道宮豊線"
    ],
    "address": '京都府宮津市字鶴賀2065-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local"
    ],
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
