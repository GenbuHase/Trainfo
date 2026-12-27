import type { Station } from '../../../types';

export const OSAKA_METRO_CHUO_STATIONS: Station[] = [
  {
    "id": "OMC-01",
    "stationNumber": "C09",
    "lineId": "osaka_metro_chuo",
    "number": 1,
    "name": "夢洲",
    "nameKana": 'ゆめしま',
    "nameEn": 'Yumeshima',
    "lat": 34.652924,
    "lng": 135.39059,
    "transfers": [],
    "address": '大阪府大阪市此花区夢洲中１丁目',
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
    "id": "OMC-02",
    "stationNumber": "C10",
    "lineId": "osaka_metro_chuo",
    "number": 2,
    "name": "コスモスクエア",
    "nameKana": 'こすもすくえあ',
    "nameEn": 'Cosmo Square',
    "lat": 34.642561,
    "lng": 135.412233,
    "transfers": [
      "Osaka Metroニュートラム"
    ],
    "address": '大阪府大阪市住之江区南港北1丁目30-21',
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
    "id": "OMC-03",
    "stationNumber": "C11",
    "lineId": "osaka_metro_chuo",
    "number": 3,
    "name": "大阪港",
    "nameKana": 'おおさかこう',
    "nameEn": 'Ōsakakō',
    "lat": 34.653965,
    "lng": 135.434401,
    "transfers": [],
    "address": '大阪府大阪市港区築港3丁目5-9',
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
    "id": "OMC-04",
    "stationNumber": "C12",
    "lineId": "osaka_metro_chuo",
    "number": 4,
    "name": "朝潮橋",
    "nameKana": 'あさしおばし',
    "nameEn": 'Asashiobashi',
    "lat": 34.66087,
    "lng": 135.448799,
    "transfers": [],
    "address": '大阪府大阪市港区田中3丁目1-4',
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
    "id": "OMC-05",
    "stationNumber": "C13",
    "lineId": "osaka_metro_chuo",
    "number": 5,
    "name": "弁天町",
    "nameKana": 'べんてんちょう',
    "nameEn": 'Bentencho',
    "lat": 34.668434,
    "lng": 135.462086,
    "transfers": [
      "JR大阪環状線"
    ],
    "address": '大阪府大阪市港区波除三丁目',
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
    "id": "OMC-06",
    "stationNumber": "C14",
    "lineId": "osaka_metro_chuo",
    "number": 6,
    "name": "九条",
    "nameKana": 'くじょう',
    "nameEn": 'Kujō',
    "lat": 34.674766,
    "lng": 135.472788,
    "transfers": [
      "阪神なんば線"
    ],
    "address": '大阪府大阪市西区九条2丁目3-2',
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
    "id": "OMC-07",
    "stationNumber": "C15",
    "lineId": "osaka_metro_chuo",
    "number": 7,
    "name": "阿波座",
    "nameKana": 'あわざ',
    "nameEn": 'Awaza',
    "lat": 34.681211,
    "lng": 135.486274,
    "transfers": [
      "Osaka Metro千日前線"
    ],
    "address": '大阪府大阪市西区西本町3丁目1-23',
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
    "id": "OMC-08",
    "stationNumber": "C16",
    "lineId": "osaka_metro_chuo",
    "number": 8,
    "name": "本町",
    "nameKana": 'ほんまち',
    "nameEn": 'Hommachi',
    "lat": 34.682021,
    "lng": 135.497179,
    "transfers": [
      "Osaka Metro御堂筋線",
      "Osaka Metro四つ橋線"
    ],
    "address": '大阪府大阪市中央区船場中央4丁目1-6',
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
      "ticketOffice": false
    }
  },
  {
    "id": "OMC-09",
    "stationNumber": "C17",
    "lineId": "osaka_metro_chuo",
    "number": 9,
    "name": "堺筋本町",
    "nameKana": 'さかいすじほんまち',
    "nameEn": 'Sakaisuji-Hommachi',
    "lat": 34.681911,
    "lng": 135.506556,
    "transfers": [
      "Osaka Metro堺筋線"
    ],
    "address": '大阪府大阪市中央区船場中央1丁目4',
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
    "id": "OMC-10",
    "stationNumber": "C18",
    "lineId": "osaka_metro_chuo",
    "number": 10,
    "name": "谷町四丁目",
    "nameKana": 'たにまちよんちょうめ',
    "nameEn": 'Tanimachi 4-chome',
    "lat": 34.681506,
    "lng": 135.517185,
    "transfers": [
      "Osaka Metro谷町線"
    ],
    "address": '大阪府大阪市中央区谷町3丁目3 府道30号',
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
    "id": "OMC-11",
    "stationNumber": "C19",
    "lineId": "osaka_metro_chuo",
    "number": 11,
    "name": "森ノ宮",
    "nameKana": 'もりのみや',
    "nameEn": 'Morinomiya',
    "lat": 34.681458,
    "lng": 135.532033,
    "transfers": [
      "JR大阪環状線",
      "Osaka Metro長堀鶴見緑地線"
    ],
    "address": '大阪府大阪市中央区森ノ宮中央一丁目',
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
      "ticketOffice": false
    }
  },
  {
    "id": "OMC-12",
    "stationNumber": "C20",
    "lineId": "osaka_metro_chuo",
    "number": 12,
    "name": "緑橋",
    "nameKana": 'みどりばし',
    "nameEn": 'Midoribashi',
    "lat": 34.680976,
    "lng": 135.543367,
    "transfers": [
      "Osaka Metro今里筋線"
    ],
    "address": '大阪府大阪市東成区東中本1丁目14-17',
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
    "id": "OMC-13",
    "stationNumber": "C21",
    "lineId": "osaka_metro_chuo",
    "number": 13,
    "name": "深江橋",
    "nameKana": 'ふかえばし',
    "nameEn": 'Fukaebashi',
    "lat": 34.679131,
    "lng": 135.557457,
    "transfers": [],
    "address": '大阪府大阪市東成区深江北1丁目1-21',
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
    "id": "OMC-14",
    "stationNumber": "C22",
    "lineId": "osaka_metro_chuo",
    "number": 14,
    "name": "高井田",
    "nameKana": 'たかいだ',
    "nameEn": 'Takaida',
    "lat": 34.6784,
    "lng": 135.571921,
    "transfers": [
      "JRおおさか東線"
    ],
    "address": '大阪府東大阪市川俣1丁目1-45',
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
    "id": "OMC-15",
    "stationNumber": "C23",
    "lineId": "osaka_metro_chuo",
    "number": 15,
    "name": "長田",
    "nameKana": 'ながた',
    "nameEn": 'Nagata',
    "lat": 34.678738,
    "lng": 135.59106,
    "transfers": [
      "近鉄けいはんな線"
    ],
    "address": '大阪府東大阪市長田中2丁目6',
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
