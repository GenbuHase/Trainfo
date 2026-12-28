import type { Station } from '../../../types';

export const KINTETSU_GOSE_STATIONS: Station[] = [
  {
    "id": "KPG-01",
    "stationNumber": "P23",
    "lineId": "kintetsu_gose",
    "number": 1,
    "name": "尺土",
    "nameKana": 'しゃくど',
    "nameEn": 'Shakudo',
    "lat": 34.508598,
    "lng": 135.721013,
    "transfers": [
      "近鉄南大阪線"
    ],
    "address": '奈良県葛城市尺土228',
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
    "id": "KPG-02",
    "stationNumber": "P24",
    "lineId": "kintetsu_gose",
    "number": 2,
    "name": "近鉄新庄",
    "nameKana": 'きんてつしんじょう',
    "nameEn": 'Kintetsu-Shinjō',
    "lat": 34.489139,
    "lng": 135.727375,
    "transfers": [],
    "address": '奈良県葛城市柿本157-4',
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
    "id": "KPG-03",
    "stationNumber": "P25",
    "lineId": "kintetsu_gose",
    "number": 3,
    "name": "忍海",
    "nameKana": 'おしみ',
    "nameEn": 'Oshimi',
    "lat": 34.476287,
    "lng": 135.731969,
    "transfers": [],
    "address": '奈良県葛城市忍海342-2',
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
    "id": "KPG-04",
    "stationNumber": "P26",
    "lineId": "kintetsu_gose",
    "number": 4,
    "name": "近鉄御所",
    "nameKana": 'きんてつごせ',
    "nameEn": 'Kintetsu Gose',
    "lat": 34.464613,
    "lng": 135.732456,
    "transfers": [
      "JR和歌山線"
    ],
    "address": '奈良県御所市末広町180-1',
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
