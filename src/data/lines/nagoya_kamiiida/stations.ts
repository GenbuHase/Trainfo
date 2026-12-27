import type { Station } from '../../../types';

export const NAGOYA_KAMIIIDA_STATIONS: Station[] = [
  {
    "id": "NGK-01",
    "stationNumber": "K02",
    "lineId": "nagoya_kamiiida",
    "number": 1,
    "name": "平安通",
    "nameKana": 'へいあんどおり',
    "nameEn": 'Heian-dōri',
    "lat": 35.196064,
    "lng": 136.929816,
    "transfers": [
      "名古屋市営地下鉄名城線"
    ],
    "address": '愛知県名古屋市北区平安通1丁目13',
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
    "id": "NGK-02",
    "stationNumber": "K01",
    "lineId": "nagoya_kamiiida",
    "number": 2,
    "name": "上飯田",
    "nameKana": 'かみいいだ',
    "nameEn": 'Kami-Iida',
    "lat": 35.203612,
    "lng": 136.929692,
    "transfers": [
      "名鉄小牧線"
    ],
    "address": '愛知県名古屋市北区上飯田通2丁目40',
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
