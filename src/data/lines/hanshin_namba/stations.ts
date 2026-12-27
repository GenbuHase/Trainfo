import type { Station } from '../../../types';

export const HANSHIN_NAMBA_STATIONS: Station[] = [
  {
    "id": "HSN-01",
    "stationNumber": "HS09",
    "lineId": "hanshin_namba",
    "number": 1,
    "name": "尼崎",
    "nameKana": 'あまがさき',
    "nameEn": 'Amagasaki',
    "lat": 34.718599,
    "lng": 135.41736,
    "transfers": [
      "阪神本線"
    ],
    "address": '兵庫県尼崎市御園町93',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_exp'],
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
    "id": "HSN-02",
    "stationNumber": "HS08",
    "lineId": "hanshin_namba",
    "number": 2,
    "name": "大物",
    "nameKana": 'だいもつ',
    "nameEn": 'Daimotsu',
    "lat": 34.716519,
    "lng": 135.42602,
    "transfers": [],
    "address": '兵庫県尼崎市大物町2丁目1-1',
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
    "id": "HSN-03",
    "stationNumber": "HS49",
    "lineId": "hanshin_namba",
    "number": 3,
    "name": "出来島",
    "nameKana": 'できじま',
    "nameEn": 'Dekijima',
    "lat": 34.707137,
    "lng": 135.436929,
    "transfers": [],
    "address": '大阪府大阪市西淀川区出来島1丁目13-6',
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
    "id": "HSN-04",
    "stationNumber": "HS48",
    "lineId": "hanshin_namba",
    "number": 4,
    "name": "福",
    "nameKana": 'ふく',
    "nameEn": 'Fuku',
    "lat": 34.699629,
    "lng": 135.443014,
    "transfers": [],
    "address": '大阪府大阪市西淀川区福町2丁目3-28',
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
    "id": "HSN-05",
    "stationNumber": "HS47",
    "lineId": "hanshin_namba",
    "number": 5,
    "name": "伝法",
    "nameKana": 'でんぽう',
    "nameEn": 'Dempō',
    "lat": 34.6892,
    "lng": 135.451648,
    "transfers": [],
    "address": '大阪府大阪市此花区伝法3丁目14-50',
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
    "id": "HSN-06",
    "stationNumber": "HS46",
    "lineId": "hanshin_namba",
    "number": 6,
    "name": "千鳥橋",
    "nameKana": 'ちどりばし',
    "nameEn": 'Chidoribashi',
    "lat": 34.685424,
    "lng": 135.458017,
    "transfers": [],
    "address": '大阪府大阪市此花区四貫島1丁目1-43',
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
    "id": "HSN-07",
    "stationNumber": "HS45",
    "lineId": "hanshin_namba",
    "number": 7,
    "name": "西九条",
    "nameKana": 'にしくじょう',
    "nameEn": 'Nishi-Kujo',
    "lat": 34.682793,
    "lng": 135.465763,
    "transfers": [
      "JR大阪環状線",
      "JRゆめ咲線"
    ],
    "address": '大阪府大阪市此花区西九条三丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_exp'],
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
    "id": "HSN-08",
    "stationNumber": "HS44",
    "lineId": "hanshin_namba",
    "number": 8,
    "name": "九条",
    "nameKana": 'くじょう',
    "nameEn": 'Kujō',
    "lat": 34.674171,
    "lng": 135.473171,
    "transfers": [
      "Osaka Metro中央線"
    ],
    "address": '大阪府大阪市西区九条2丁目3-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_exp'],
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
    "id": "HSN-09",
    "stationNumber": "HS43",
    "lineId": "hanshin_namba",
    "number": 9,
    "name": "ドーム前",
    "nameKana": 'どーむまえ',
    "nameEn": 'Dome-Mae',
    "lat": 34.670461,
    "lng": 135.478483,
    "transfers": [
      "Osaka Metro長堀鶴見緑地線"
    ],
    "address": '大阪府大阪市西区千代崎3丁目北2-14',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_exp'],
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
    "id": "HSN-10",
    "stationNumber": "HS42",
    "lineId": "hanshin_namba",
    "number": 10,
    "name": "桜川",
    "nameKana": 'さくらがわ',
    "nameEn": 'Sakuragawa',
    "lat": 34.66824,
    "lng": 135.490396,
    "transfers": [
      "Osaka Metro千日前線"
    ],
    "address": '大阪府大阪市浪速区桜川3丁目8-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_exp'],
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
    "id": "HSN-11",
    "stationNumber": "HS41",
    "lineId": "hanshin_namba",
    "number": 11,
    "name": "大阪難波",
    "nameKana": 'おおさかなんば',
    "nameEn": 'Ōsaka Namba',
    "lat": 34.667248,
    "lng": 135.497787,
    "transfers": [
      "近鉄難波線",
      "Osaka Metro御堂筋線",
      "Osaka Metro四つ橋線",
      "Osaka Metro千日前線",
      "南海本線",
      "南海高野線",
      "JR大和路線"
    ],
    "address": '大阪府大阪市中央区難波4丁目1-17',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid_exp'],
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
