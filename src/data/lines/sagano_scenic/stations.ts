import type { Station } from '../../../types';

export const SAGANO_SCENIC_STATIONS: Station[] = [
  {
    "id": "SGS-01",
    "lineId": "sagano_scenic",
    "number": 1,
    "name": "トロッコ嵯峨",
    "nameKana": 'とろっこさがえき',
    "nameEn": 'Torokko Saga',
    "lat": 35.018823,
    "lng": 135.680595,
    "transfers": [
      "JR嵯峨野線"
    ],
    "address": "京都府京都市右京区嵯峨天龍寺車道町",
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
    "id": "SGS-02",
    "lineId": "sagano_scenic",
    "number": 2,
    "name": "トロッコ嵐山",
    "nameKana": 'とろっこあらしやま',
    "nameEn": 'Torokko Arashiyama Station',
    "lat": 35.017123,
    "lng": 135.67033,
    "transfers": [],
    "address": '京都府京都市右京区嵯峨小倉山田淵山町4-2',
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
    "id": "SGS-03",
    "lineId": "sagano_scenic",
    "number": 3,
    "name": "トロッコ保津峡",
    "nameKana": 'とろっこほづきょう',
    "nameEn": 'Torokko Hozukyō',
    "lat": 35.02591,
    "lng": 135.645959,
    "transfers": [],
    "address": "京都府京都市西京区嵐山北松尾山",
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
    "id": "SGS-04",
    "lineId": "sagano_scenic",
    "number": 4,
    "name": "トロッコ亀岡",
    "nameKana": 'とろっこかめおか',
    "nameEn": 'Torokko Kameoka',
    "lat": 35.013106,
    "lng": 135.606831,
    "transfers": [
      "JR嵯峨野線"
    ],
    "address": "京都府亀岡市篠町山本神田",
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
