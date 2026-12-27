import type { Station } from '../../../types';

export const KEIHAN_KEISHIN_STATIONS: Station[] = [
  {
    "id": "OT-01",
    "stationNumber": "T08",
    "lineId": "keihan_keishin",
    "number": 1,
    "name": "御陵",
    "nameKana": 'みささぎ',
    "nameEn": 'Misasagi',
    "lat": 34.995817,
    "lng": 135.802336,
    "transfers": [
      "京都市営地下鉄東西線"
    ],
    "address": '京都府京都市山科区御陵原西町17-4',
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
    "id": "OT-02",
    "stationNumber": "OT31",
    "lineId": "keihan_keishin",
    "number": 2,
    "name": "京阪山科",
    "nameKana": 'けいはんやましな',
    "nameEn": 'Keihan-Yamashina',
    "lat": 34.992074,
    "lng": 135.816628,
    "transfers": [
      "JR琵琶湖線",
      "JR湖西線",
      "京都市営地下鉄東西線"
    ],
    "address": '京都府京都市山科区安朱桟敷町8-2',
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
      "ticketOffice": false
    }
  },
  {
    "id": "OT-03",
    "stationNumber": "OT32",
    "lineId": "keihan_keishin",
    "number": 3,
    "name": "四宮",
    "nameKana": 'しのみや',
    "nameEn": 'Shinomiya',
    "lat": 34.991884,
    "lng": 135.823912,
    "transfers": [],
    "address": '京都府京都市山科区四ノ宮堂ノ後町16-1',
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
    "id": "OT-04",
    "stationNumber": "OT33",
    "lineId": "keihan_keishin",
    "number": 4,
    "name": "追分",
    "nameKana": 'おいわけ',
    "nameEn": 'Oiwake',
    "lat": 34.9916,
    "lng": 135.837174,
    "transfers": [],
    "address": '滋賀県大津市追分町6',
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
    "id": "OT-05",
    "stationNumber": "OT34",
    "lineId": "keihan_keishin",
    "number": 5,
    "name": "大谷",
    "nameKana": 'おおたに',
    "nameEn": 'Otani',
    "lat": 34.994183,
    "lng": 135.853538,
    "transfers": [],
    "address": '滋賀県大津市大谷町23-5',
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
    "id": "OT-06",
    "stationNumber": "OT35",
    "lineId": "keihan_keishin",
    "number": 6,
    "name": "上栄町",
    "nameKana": 'かみさかえまち',
    "nameEn": 'Kamisakaemachi',
    "lat": 35.005588,
    "lng": 135.860378,
    "transfers": [],
    "address": '滋賀県大津市札の辻1-7',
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
    "id": "OT-07",
    "stationNumber": "OT12",
    "lineId": "keihan_keishin",
    "number": 7,
    "name": "びわ湖浜大津",
    "nameKana": 'びわこはまおおつ',
    "nameEn": 'Biwako-hamaotsu',
    "lat": 35.011158,
    "lng": 135.864438,
    "transfers": [
      "京阪石山坂本線"
    ],
    "address": '滋賀県大津市浜大津1丁目3-8',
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
