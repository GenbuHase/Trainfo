import type { Station } from '../../../types';

export const KOBE_ROKKO_LINER_STATIONS: Station[] = [
  {
    "id": "RL-01",
    "stationNumber": "R01",
    "lineId": "kobe_rokko_liner",
    "number": 1,
    "name": "住吉",
    "nameKana": 'すみよし',
    "nameEn": 'Sumiyoshi',
    "lat": 34.719529,
    "lng": 135.262292,
    "transfers": [
      "JR神戸線"
    ],
    "address": '兵庫県神戸市東灘区住吉本町一丁目',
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
    "id": "RL-02",
    "stationNumber": "R02",
    "lineId": "kobe_rokko_liner",
    "number": 2,
    "name": "魚崎",
    "nameKana": 'うおざき',
    "nameEn": 'Uozaki',
    "lat": 34.713756,
    "lng": 135.268586,
    "transfers": [
      "阪神本線"
    ],
    "address": '兵庫県神戸市東灘区魚崎中町4丁目7-1',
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
    "id": "RL-03",
    "stationNumber": "R03",
    "lineId": "kobe_rokko_liner",
    "number": 3,
    "name": "南魚崎",
    "nameKana": 'みなみうおざき',
    "nameEn": 'Minami Uozaki',
    "lat": 34.706812,
    "lng": 135.267773,
    "transfers": [],
    "address": '兵庫県神戸市東灘区魚崎西町1丁目1',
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
    "id": "RL-04",
    "stationNumber": "R04",
    "lineId": "kobe_rokko_liner",
    "number": 4,
    "name": "アイランド北口",
    "nameKana": 'あいらんどきたぐち',
    "nameEn": 'Island Kitaguchi',
    "lat": 34.693211,
    "lng": 135.268825,
    "transfers": [],
    "address": '兵庫県神戸市東灘区向洋町中1丁目',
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
    "id": "RL-05",
    "stationNumber": "R05",
    "lineId": "kobe_rokko_liner",
    "number": 5,
    "name": "アイランドセンター",
    "nameKana": 'あいらんどせんたー',
    "nameEn": 'Island Center',
    "lat": 34.689237,
    "lng": 135.269359,
    "transfers": [],
    "address": '兵庫県神戸市東灘区向洋町中2丁目',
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
    "id": "RL-06",
    "stationNumber": "R06",
    "lineId": "kobe_rokko_liner",
    "number": 6,
    "name": "マリンパーク",
    "nameKana": 'まりんぱーく',
    "nameEn": 'Marine Park',
    "lat": 34.684284,
    "lng": 135.270061,
    "transfers": [],
    "address": '兵庫県神戸市東灘区向洋町中4丁目',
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
