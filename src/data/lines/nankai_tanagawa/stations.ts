import type { Station } from '../../../types';

export const NANKAI_TANAGAWA_STATIONS: Station[] = [
  {
    "id": "NKTN-01",
    "stationNumber": "NK41",
    "lineId": "nankai_tanagawa",
    "number": 1,
    "name": "みさき公園",
    "nameKana": 'みさきこうえん',
    "nameEn": 'Misaki-kōen',
    "lat": 34.324191,
    "lng": 135.16119,
    "transfers": [
      "南海本線"
    ],
    "address": '大阪府泉南郡岬町淡輪3714',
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
    "id": "NKTN-02",
    "stationNumber": "NK41-1",
    "lineId": "nankai_tanagawa",
    "number": 2,
    "name": "深日町",
    "nameKana": 'ふけちょう',
    "nameEn": 'Fukechō',
    "lat": 34.318296,
    "lng": 135.148425,
    "transfers": [],
    "address": '大阪府泉南郡岬町深日1433',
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
    "id": "NKTN-03",
    "stationNumber": "NK41-2",
    "lineId": "nankai_tanagawa",
    "number": 3,
    "name": "深日港",
    "nameKana": 'ふけこう',
    "nameEn": 'Fukekō',
    "lat": 34.317361,
    "lng": 135.14158,
    "transfers": [],
    "address": '大阪府泉南郡岬町深日2535',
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
    "id": "NKTN-04",
    "stationNumber": "NK41-3",
    "lineId": "nankai_tanagawa",
    "number": 4,
    "name": "多奈川",
    "nameKana": 'たながわ',
    "nameEn": 'Tanagawa',
    "lat": 34.316732,
    "lng": 135.137129,
    "transfers": [],
    "address": '大阪府泉南郡岬町多奈川谷川2290',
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
