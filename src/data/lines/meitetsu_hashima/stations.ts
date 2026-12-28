import type { Station } from '../../../types';

export const MEITETSU_HASHIMA_STATIONS: Station[] = [
  {
    "id": "THH-01",
    "stationNumber": "TH08",
    "lineId": "meitetsu_hashima",
    "number": 1,
    "name": "江吉良",
    "nameKana": 'えぎら',
    "nameEn": 'Egira',
    "lat": 35.315762,
    "lng": 136.699742,
    "transfers": [
      "名鉄竹鼻線"
    ],
    "address": '岐阜県羽島市江吉良町江東839番地',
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
    "id": "THH-02",
    "stationNumber": "TH09",
    "lineId": "meitetsu_hashima",
    "number": 2,
    "name": "新羽島",
    "nameKana": 'しんはしま',
    "nameEn": 'Shin Hashima',
    "lat": 35.315289,
    "lng": 136.686811,
    "transfers": [
      "JR東海道新幹線"
    ],
    "address": '岐阜県羽島市舟橋町宮北1丁目1番地1',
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
