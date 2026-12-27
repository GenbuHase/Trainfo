import type { Station } from '../../../types';

export const HANKYU_IMAZU_NORTH_STATIONS: Station[] = [
  {
    "id": "HKIN-01",
    "stationNumber": "HK-56",
    "lineId": "hankyu_imazu_north",
    "number": 1,
    "name": "宝塚",
    "nameKana": 'たからづか',
    "nameEn": 'Takarazuka',
    "lat": 34.810843,
    "lng": 135.339912,
    "transfers": [
      "阪急宝塚本線",
      "JR宝塚線"
    ],
    "address": '兵庫県宝塚市栄町二丁目',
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
    "id": "HKIN-02",
    "stationNumber": "HK-28",
    "lineId": "hankyu_imazu_north",
    "number": 2,
    "name": "宝塚南口",
    "nameKana": 'たからづかみなみぐち',
    "nameEn": 'Takarazuka-Minamiguchi',
    "lat": 34.804165,
    "lng": 135.345864,
    "transfers": [],
    "address": '兵庫県宝塚市南口1丁目7-53',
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
    "id": "HKIN-03",
    "stationNumber": "HK-27",
    "lineId": "hankyu_imazu_north",
    "number": 3,
    "name": "逆瀬川",
    "nameKana": 'さかせがわ',
    "nameEn": 'Sasegawa',
    "lat": 34.797678,
    "lng": 135.350402,
    "transfers": [],
    "address": '兵庫県宝塚市逆瀬川2丁目1-17',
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
    "id": "HKIN-04",
    "stationNumber": "HK-26",
    "lineId": "hankyu_imazu_north",
    "number": 4,
    "name": "小林",
    "nameKana": 'おばやし',
    "nameEn": 'Obayashi',
    "lat": 34.789162,
    "lng": 135.352407,
    "transfers": [],
    "address": '兵庫県宝塚市千種2丁目1-1',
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
    "id": "HKIN-05",
    "stationNumber": "HK-25",
    "lineId": "hankyu_imazu_north",
    "number": 5,
    "name": "仁川",
    "nameKana": 'にがわ',
    "nameEn": 'Nigawa',
    "lat": 34.774798,
    "lng": 135.356995,
    "transfers": [],
    "address": '兵庫県宝塚市仁川北3丁目3',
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
    "id": "HKIN-06",
    "stationNumber": "HK-24",
    "lineId": "hankyu_imazu_north",
    "number": 6,
    "name": "甲東園",
    "nameKana": 'こうとうえん',
    "nameEn": 'Kōtōen',
    "lat": 34.766883,
    "lng": 135.35975,
    "transfers": [],
    "address": '兵庫県西宮市甲東園1丁目5',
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
    "id": "HKIN-07",
    "stationNumber": "HK-23",
    "lineId": "hankyu_imazu_north",
    "number": 7,
    "name": "門戸厄神",
    "nameKana": 'もんどやくじん',
    "nameEn": 'Mondo-Yakujin',
    "lat": 34.757587,
    "lng": 135.35827,
    "transfers": [],
    "address": '兵庫県西宮市門戸荘16-2',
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
    "id": "HKIN-08",
    "stationNumber": "HK-08",
    "lineId": "hankyu_imazu_north",
    "number": 8,
    "name": "西宮北口",
    "nameKana": 'にしのみやきたぐち',
    "nameEn": 'Nishinomiya-Kitaguchi',
    "lat": 34.745972,
    "lng": 135.356801,
    "transfers": [
      "阪急神戸本線",
      "阪急今津線（南線）"
    ],
    "address": '兵庫県西宮市高松町6-20',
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
