import type { Station } from '../../../types';

export const TKJ_JOHOKU_STATIONS: Station[] = [
  {
    "id": "TKJ-01",
    "lineId": "tkj_johoku",
    "number": 1,
    "name": "勝川",
    "nameKana": 'かちがわ',
    "nameEn": 'Kachigawa',
    "lat": 35.22756,
    "lng": 136.95207,
    "transfers": [
      "JR中央本線（名古屋～塩尻）"
    ],
    "address": '愛知県春日井市松新町五丁目',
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
    "id": "TKJ-02",
    "lineId": "tkj_johoku",
    "number": 2,
    "name": "味美",
    "nameKana": 'あじよし',
    "nameEn": 'Ajiyoshi',
    "lat": 35.229495,
    "lng": 136.932404,
    "transfers": [],
    "address": '愛知県春日井市中新町2丁目22',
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
    "id": "TKJ-03",
    "lineId": "tkj_johoku",
    "number": 3,
    "name": "比良",
    "nameKana": 'ひら',
    "nameEn": 'Hira',
    "lat": 35.228685,
    "lng": 136.902813,
    "transfers": [],
    "address": '愛知県名古屋市西区比良三丁目403',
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
    "id": "TKJ-04",
    "lineId": "tkj_johoku",
    "number": 4,
    "name": "小田井",
    "nameKana": 'おたい',
    "nameEn": 'Otai',
    "lat": 35.22104,
    "lng": 136.88057,
    "transfers": [
      "名古屋市営地下鉄鶴舞線",
      "名鉄犬山線"
    ],
    "address": '愛知県名古屋市西区八筋町189-3',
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
    "id": "TKJ-05",
    "lineId": "tkj_johoku",
    "number": 5,
    "name": "尾張星の宮",
    "nameKana": 'おわりほしのみや',
    "nameEn": 'Owari-Hoshinomiya',
    "lat": 35.212987,
    "lng": 136.855025,
    "transfers": [],
    "address": '愛知県清須市阿原星の宮119',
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
    "id": "TKJ-06",
    "lineId": "tkj_johoku",
    "number": 6,
    "name": "枇杷島",
    "nameKana": 'びわじま',
    "nameEn": 'Biwajima',
    "lat": 35.199379,
    "lng": 136.861291,
    "transfers": [
      "JR東海道本線（豊橋～米原）"
    ],
    "address": '愛知県清須市西枇杷島町芝場',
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
