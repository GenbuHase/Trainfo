import type { Station } from '../../../types';

export const KINTETSU_SUZUKA_STATIONS: Station[] = [
  {
    "id": "KLS-01",
    "stationNumber": "L29",
    "lineId": "kintetsu_suzuka",
    "number": 1,
    "name": "伊勢若松",
    "nameKana": 'いせわかまつ',
    "nameEn": 'Ise-Wakamatsu',
    "lat": 34.869617,
    "lng": 136.616861,
    "transfers": [
      "近鉄名古屋線"
    ],
    "address": '三重県鈴鹿市若松西4丁目17-8',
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
    "id": "KLS-02",
    "stationNumber": "L30",
    "lineId": "kintetsu_suzuka",
    "number": 2,
    "name": "柳",
    "nameKana": 'やなぎ',
    "nameEn": 'Yanagi',
    "lat": 34.871669,
    "lng": 136.595763,
    "transfers": [],
    "address": '三重県鈴鹿市柳町726-4',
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
    "id": "KLS-03",
    "stationNumber": "L31",
    "lineId": "kintetsu_suzuka",
    "number": 3,
    "name": "鈴鹿市",
    "nameKana": 'すずかし',
    "nameEn": 'Suzukashi',
    "lat": 34.884096,
    "lng": 136.582529,
    "transfers": [],
    "address": '三重県鈴鹿市神戸1丁目1-1',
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
    "id": "KLS-04",
    "stationNumber": "L32",
    "lineId": "kintetsu_suzuka",
    "number": 4,
    "name": "三日市",
    "nameKana": 'みっかいち',
    "nameEn": 'Mikkaichi',
    "lat": 34.880221,
    "lng": 136.562022,
    "transfers": [],
    "address": '三重県鈴鹿市三日市2丁目6-1',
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
    "id": "KLS-05",
    "stationNumber": "L33",
    "lineId": "kintetsu_suzuka",
    "number": 5,
    "name": "平田町",
    "nameKana": 'ひらたちょう',
    "nameEn": 'Hiratacho',
    "lat": 34.874943,
    "lng": 136.541899,
    "transfers": [],
    "address": '三重県鈴鹿市算所3丁目1-1',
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
