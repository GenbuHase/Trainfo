import type { Station } from '../../../types';

export const NANKAI_SHIOMIBASHI_STATIONS: Station[] = [
  {
    "id": "NKSH-01",
    "stationNumber": "NK06-5",
    "lineId": "nankai_shiomibashi",
    "number": 1,
    "name": "汐見橋",
    "nameKana": 'しおみばし',
    "nameEn": 'Shiomibashi',
    "lat": 34.667961,
    "lng": 135.486324,
    "transfers": [
      "阪神なんば線",
      "Osaka Metro千日前線"
    ],
    "address": '大阪府大阪市浪速区桜川3丁目8-74',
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
    "id": "NKSH-02",
    "stationNumber": "NK06-4",
    "lineId": "nankai_shiomibashi",
    "number": 2,
    "name": "芦原町",
    "nameKana": 'あしはらちょう',
    "nameEn": 'Ashiharacho',
    "lat": 34.660508,
    "lng": 135.48644,
    "transfers": [],
    "address": '大阪府大阪市浪速区芦原2丁目5-31',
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
    "id": "NKSH-03",
    "stationNumber": "NK06-3",
    "lineId": "nankai_shiomibashi",
    "number": 3,
    "name": "木津川",
    "nameKana": 'きづがわ',
    "nameEn": 'Kizugawa',
    "lat": 34.654795,
    "lng": 135.483149,
    "transfers": [],
    "address": '大阪府大阪市西成区北津守1丁目8-67',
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
    "id": "NKSH-04",
    "stationNumber": "NK06-2",
    "lineId": "nankai_shiomibashi",
    "number": 4,
    "name": "津守",
    "nameKana": 'つもり',
    "nameEn": 'Tsumori',
    "lat": 34.646986,
    "lng": 135.483359,
    "transfers": [],
    "address": '大阪府大阪市西成区津守1丁目10-18',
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
    "id": "NKSH-05",
    "stationNumber": "NK06-1",
    "lineId": "nankai_shiomibashi",
    "number": 5,
    "name": "西天下茶屋",
    "nameKana": 'にしてんがちゃや',
    "nameEn": 'Nishi-Tengachaya',
    "lat": 34.638547,
    "lng": 135.489225,
    "transfers": [],
    "address": '大阪府大阪市西成区橘3丁目3-23',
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
    "id": "NKSH-06",
    "stationNumber": "NK06",
    "lineId": "nankai_shiomibashi",
    "number": 6,
    "name": "岸里玉出",
    "nameKana": 'きしのさとたまで',
    "nameEn": 'Kishinosato-tamade',
    "lat": 34.629508,
    "lng": 135.494608,
    "transfers": [
      "南海本線",
      "南海高野線"
    ],
    "address": '大阪府大阪市西成区玉出東1丁目1-17',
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
