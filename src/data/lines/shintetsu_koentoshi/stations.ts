import type { Station } from '../../../types';

export const SHINTETSU_KOENTOSHI_STATIONS: Station[] = [
  {
    "id": "KBK3-01",
    "stationNumber": "KB27",
    "lineId": "shintetsu_koentoshi",
    "number": 1,
    "name": "横山",
    "nameKana": 'よこやま',
    "nameEn": 'Yokoyama',
    "lat": 34.876263,
    "lng": 135.219376,
    "transfers": [
      "神戸電鉄三田線"
    ],
    "address": '兵庫県三田市南が丘2丁目9-13',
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
    "id": "KBK3-02",
    "stationNumber": "KB31",
    "lineId": "shintetsu_koentoshi",
    "number": 2,
    "name": "フラワータウン",
    "nameKana": 'ふらわーたうん',
    "nameEn": 'Flower Town',
    "lat": 34.885603,
    "lng": 135.2023,
    "transfers": [],
    "address": '兵庫県三田市弥生が丘1丁目',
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
    "id": "KBK3-03",
    "stationNumber": "KB32",
    "lineId": "shintetsu_koentoshi",
    "number": 3,
    "name": "南ウッディタウン",
    "nameKana": 'みなみうっでぃたうん',
    "nameEn": 'Minami Woody Town',
    "lat": 34.901641,
    "lng": 135.189617,
    "transfers": [],
    "address": '兵庫県三田市あかしあ台5丁目101-5',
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
    "id": "KBK3-04",
    "stationNumber": "KB33",
    "lineId": "shintetsu_koentoshi",
    "number": 4,
    "name": "ウッディタウン中央",
    "nameKana": 'うっでぃたうんちゅうおう',
    "nameEn": 'Woody Town Chūō',
    "lat": 34.909752,
    "lng": 135.183715,
    "transfers": [],
    "address": '兵庫県三田市ゆりのき台1丁目102',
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
