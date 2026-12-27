import type { Station } from '../../../types';

export const ISE_RAILWAY_STATIONS: Station[] = [
  {
    "id": "ISE-01",
    "lineId": "ise_railway",
    "number": 1,
    "name": "河原田",
    "nameKana": 'かわらだ',
    "nameEn": 'Kawarada',
    "lat": 34.91088,
    "lng": 136.599045,
    "transfers": [
      "JR関西本線（名古屋～亀山）"
    ],
    "address": '三重県四日市市河原田町',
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
    "id": "ISE-02",
    "lineId": "ise_railway",
    "number": 2,
    "name": "鈴鹿",
    "nameKana": 'すずか',
    "nameEn": 'Suzuka',
    "lat": 34.878663,
    "lng": 136.588898,
    "transfers": [],
    "address": '三重県鈴鹿市矢橋1丁目11-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid_mie",
      "limited_exp"
    ],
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
    "id": "ISE-03",
    "lineId": "ise_railway",
    "number": 3,
    "name": "玉垣",
    "nameKana": 'たまがき',
    "nameEn": 'Tamagaki',
    "lat": 34.855337,
    "lng": 136.570132,
    "transfers": [],
    "address": '三重県鈴鹿市桜島町1丁目20',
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
    "id": "ISE-04",
    "lineId": "ise_railway",
    "number": 4,
    "name": "鈴鹿サーキット稲生",
    "nameKana": 'すずかさーきっといのう',
    "nameEn": 'Suzuka Circuit Inō',
    "lat": 34.840909,
    "lng": 136.554873,
    "transfers": [],
    "address": '三重県鈴鹿市稲生西3丁目8',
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
    "id": "ISE-05",
    "lineId": "ise_railway",
    "number": 5,
    "name": "徳田",
    "nameKana": 'とくだ',
    "nameEn": 'Tokuda',
    "lat": 34.826124,
    "lng": 136.54395,
    "transfers": [],
    "address": '三重県鈴鹿市徳田町1413-2',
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
    "id": "ISE-06",
    "lineId": "ise_railway",
    "number": 6,
    "name": "中瀬古",
    "nameKana": 'なかせこ',
    "nameEn": 'Nakaseko',
    "lat": 34.81247,
    "lng": 136.543063,
    "transfers": [],
    "address": '三重県鈴鹿市郡山町663-571',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_mie'],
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
    "id": "ISE-07",
    "lineId": "ise_railway",
    "number": 7,
    "name": "伊勢上野",
    "nameKana": 'いせうえの',
    "nameEn": 'Ise-Ueno',
    "lat": 34.800392,
    "lng": 136.542461,
    "transfers": [],
    "address": '三重県津市河芸町上野3528-2',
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
    "id": "ISE-08",
    "lineId": "ise_railway",
    "number": 8,
    "name": "河芸",
    "nameKana": 'かわげ',
    "nameEn": 'Kawage',
    "lat": 34.781279,
    "lng": 136.531153,
    "transfers": [],
    "address": '三重県津市河芸町浜田',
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
    "id": "ISE-09",
    "lineId": "ise_railway",
    "number": 9,
    "name": "東一身田",
    "nameKana": 'ひがしいしんでん',
    "nameEn": 'Higashi-Ishinden',
    "lat": 34.758635,
    "lng": 136.512107,
    "transfers": [],
    "address": '三重県津市一身田平野31-2',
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
    "id": "ISE-10",
    "lineId": "ise_railway",
    "number": 10,
    "name": "津",
    "nameKana": 'つ',
    "nameEn": 'Tsu',
    "lat": 34.733992,
    "lng": 136.510183,
    "transfers": [
      "JR紀勢本線（亀山～新宮）",
      "近鉄名古屋線"
    ],
    "address": '三重県津市羽所町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid_mie",
      "limited_exp"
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
