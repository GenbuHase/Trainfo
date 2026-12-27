import type { Station } from '../../../types';

export const OSAKA_MONORAIL_MAIN_STATIONS: Station[] = [
  {
    "id": "OMR-01",
    "stationNumber": "11",
    "lineId": "osaka_monorail_main",
    "number": 1,
    "name": "大阪空港",
    "nameKana": 'おおさかくうこう',
    "nameEn": 'Osaka Airport',
    "lat": 34.791344,
    "lng": 135.441976,
    "transfers": [],
    "address": '大阪府豊中市螢池西町3丁目551',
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
    "id": "OMR-02",
    "stationNumber": "12",
    "lineId": "osaka_monorail_main",
    "number": 2,
    "name": "蛍池",
    "nameKana": 'ほたるがいけ',
    "nameEn": 'Hotarugaike',
    "lat": 34.794035,
    "lng": 135.449472,
    "transfers": [
      "阪急宝塚本線"
    ],
    "address": '大阪府豊中市螢池東町1丁目5-1',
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
    "id": "OMR-03",
    "stationNumber": "13",
    "lineId": "osaka_monorail_main",
    "number": 3,
    "name": "柴原阪大前",
    "nameKana": 'しばはらはんだいまえ',
    "nameEn": 'Shibahara-handai-mae',
    "lat": 34.800309,
    "lng": 135.458659,
    "transfers": [],
    "address": '大阪府豊中市柴原町4丁目115-1',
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
    "id": "OMR-04",
    "stationNumber": "14",
    "lineId": "osaka_monorail_main",
    "number": 4,
    "name": "少路",
    "nameKana": 'しょうじ',
    "nameEn": 'Shoji',
    "lat": 34.804301,
    "lng": 135.475409,
    "transfers": [],
    "address": '大阪府豊中市少路1丁目',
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
    "id": "OMR-05",
    "stationNumber": "15",
    "lineId": "osaka_monorail_main",
    "number": 5,
    "name": "千里中央",
    "nameKana": 'せんりちゅうおう',
    "nameEn": 'Senri-Chūō',
    "lat": 34.807504,
    "lng": 135.495193,
    "transfers": [
      "北大阪急行南北線"
    ],
    "address": '大阪府豊中市新千里東町1丁目5-4',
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
    "id": "OMR-06",
    "stationNumber": "16",
    "lineId": "osaka_monorail_main",
    "number": 6,
    "name": "山田",
    "nameKana": 'やまだ',
    "nameEn": 'Yamada',
    "lat": 34.805593,
    "lng": 135.515555,
    "transfers": [
      "阪急千里線"
    ],
    "address": '大阪府吹田市山田西4丁目557番地先',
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
    "id": "OMR-07",
    "stationNumber": "17",
    "lineId": "osaka_monorail_main",
    "number": 7,
    "name": "万博記念公園",
    "nameKana": 'ばんぱくきねんこうえん',
    "nameEn": 'Bampakukinenkoen',
    "lat": 34.806922,
    "lng": 135.530143,
    "transfers": [
      "大阪モノレール彩都線"
    ],
    "address": '大阪府吹田市千里万博公園1',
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
    "id": "OMR-08",
    "stationNumber": "18",
    "lineId": "osaka_monorail_main",
    "number": 8,
    "name": "宇野辺",
    "nameKana": 'うのべ',
    "nameEn": 'Unobe',
    "lat": 34.808028,
    "lng": 135.554547,
    "transfers": [],
    "address": '大阪府茨木市宇野辺1丁目',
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
    "id": "OMR-09",
    "stationNumber": "19",
    "lineId": "osaka_monorail_main",
    "number": 9,
    "name": "南茨木",
    "nameKana": 'みなみいばらき',
    "nameEn": 'Minami Ibaraki',
    "lat": 34.803193,
    "lng": 135.564732,
    "transfers": [
      "阪急京都本線"
    ],
    "address": '大阪府茨木市天王2丁目1-13',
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
    "id": "OMR-10",
    "stationNumber": "20",
    "lineId": "osaka_monorail_main",
    "number": 10,
    "name": "沢良宜",
    "nameKana": 'さわらぎ',
    "nameEn": 'Sawaragi',
    "lat": 34.793102,
    "lng": 135.565664,
    "transfers": [],
    "address": '大阪府茨木市高浜町2',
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
    "id": "OMR-11",
    "stationNumber": "21",
    "lineId": "osaka_monorail_main",
    "number": 11,
    "name": "摂津",
    "nameKana": 'せっつ',
    "nameEn": 'Settsu',
    "lat": 34.780155,
    "lng": 135.561353,
    "transfers": [],
    "address": '大阪府摂津市鶴野1丁目1-41',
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
    "id": "OMR-12",
    "stationNumber": "22",
    "lineId": "osaka_monorail_main",
    "number": 12,
    "name": "南摂津",
    "nameKana": 'みなみせっつ',
    "nameEn": 'Minami Settsu',
    "lat": 34.765439,
    "lng": 135.568644,
    "transfers": [],
    "address": '大阪府摂津市東一津屋15-35',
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
    "id": "OMR-13",
    "stationNumber": "23",
    "lineId": "osaka_monorail_main",
    "number": 13,
    "name": "大日",
    "nameKana": 'だいにち',
    "nameEn": 'Dainichi',
    "lat": 34.750181,
    "lng": 135.578214,
    "transfers": [
      "Osaka Metro谷町線"
    ],
    "address": '大阪府守口市大日町2丁目10-7',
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
    "id": "OMR-14",
    "stationNumber": "24",
    "lineId": "osaka_monorail_main",
    "number": 14,
    "name": "門真市",
    "nameKana": 'かどまし',
    "nameEn": 'Kadomashi',
    "lat": 34.73811,
    "lng": 135.582649,
    "transfers": [
      "京阪本線"
    ],
    "address": '大阪府門真市新橋町36-7番地先',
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
