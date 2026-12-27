import type { Station } from '../../../types';

export const HANKYU_SENRI_STATIONS: Station[] = [
  {
    "id": "HKS-01",
    "stationNumber": "K11",
    "lineId": "hankyu_senri",
    "number": 1,
    "name": "天神橋筋六丁目",
    "nameKana": 'てんじんばしすじろくちょうめ',
    "nameEn": 'Tenjinbashisuji-rokuchome',
    "lat": 34.70981,
    "lng": 135.510858,
    "transfers": [
      "Osaka Metro堺筋線",
      "Osaka Metro谷町線"
    ],
    "address": '大阪府大阪市北区浪花町14−28',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "HKS-02",
    "stationNumber": "HK-87",
    "lineId": "hankyu_senri",
    "number": 2,
    "name": "柴島",
    "nameKana": 'くにじま',
    "nameEn": 'Kunijima',
    "lat": 34.728481,
    "lng": 135.511518,
    "transfers": [],
    "address": '大阪府大阪市東淀川区柴島2丁目12-3',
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
    "id": "HKS-03",
    "stationNumber": "HK-63",
    "lineId": "hankyu_senri",
    "number": 3,
    "name": "淡路",
    "nameKana": 'あわじ',
    "nameEn": 'Awaji',
    "lat": 34.739263,
    "lng": 135.516875,
    "transfers": [
      "阪急京都本線",
      "JRおおさか東線"
    ],
    "address": '大阪府大阪市東淀川区東淡路4丁目17-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "HKS-04",
    "stationNumber": "HK-88",
    "lineId": "hankyu_senri",
    "number": 4,
    "name": "下新庄",
    "nameKana": 'しもしんじょう',
    "nameEn": 'Shimo-Shinjo',
    "lat": 34.746175,
    "lng": 135.520079,
    "transfers": [],
    "address": '大阪府大阪市東淀川区下新庄5-1-21',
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
    "id": "HKS-05",
    "stationNumber": "HK-89",
    "lineId": "hankyu_senri",
    "number": 5,
    "name": "吹田",
    "nameKana": 'すいた',
    "nameEn": 'Suita',
    "lat": 34.759691,
    "lng": 135.517388,
    "transfers": [],
    "address": '大阪府吹田市西の庄町',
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
    "id": "HKS-06",
    "stationNumber": "HK-90",
    "lineId": "hankyu_senri",
    "number": 6,
    "name": "豊津",
    "nameKana": 'とよつ',
    "nameEn": 'Toyotsu',
    "lat": 34.76436,
    "lng": 135.509272,
    "transfers": [],
    "address": '大阪府吹田市垂水町1丁目1',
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
    "id": "HKS-07",
    "stationNumber": "HK-91",
    "lineId": "hankyu_senri",
    "number": 7,
    "name": "関大前",
    "nameKana": 'かんだいまえ',
    "nameEn": 'Kandai-mae',
    "lat": 34.771095,
    "lng": 135.506056,
    "transfers": [],
    "address": '大阪府吹田市千里山東1丁目5-16',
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
    "id": "HKS-08",
    "stationNumber": "HK-92",
    "lineId": "hankyu_senri",
    "number": 8,
    "name": "千里山",
    "nameKana": 'せんりやま',
    "nameEn": 'Senriyama',
    "lat": 34.779208,
    "lng": 135.50539,
    "transfers": [],
    "address": '大阪府吹田市千里山西5丁目1-1',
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
    "id": "HKS-09",
    "stationNumber": "HK-93",
    "lineId": "hankyu_senri",
    "number": 9,
    "name": "南千里",
    "nameKana": 'みなみせんり',
    "nameEn": 'Minami-Senri',
    "lat": 34.792524,
    "lng": 135.508745,
    "transfers": [],
    "address": '大阪府吹田市佐竹台1丁目4-1',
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
    "id": "HKS-10",
    "stationNumber": "HK-94",
    "lineId": "hankyu_senri",
    "number": 10,
    "name": "山田",
    "nameKana": 'やまだ',
    "nameEn": 'Yamada',
    "lat": 34.80424,
    "lng": 135.515668,
    "transfers": [
      "大阪モノレール本線"
    ],
    "address": '大阪府吹田市山田西4丁目557番地先',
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
    "id": "HKS-11",
    "stationNumber": "HK-95",
    "lineId": "hankyu_senri",
    "number": 11,
    "name": "北千里",
    "nameKana": 'きたせんり',
    "nameEn": 'Kita-Senri',
    "lat": 34.820034,
    "lng": 135.511076,
    "transfers": [],
    "address": '大阪府吹田市古江台4丁目2',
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
