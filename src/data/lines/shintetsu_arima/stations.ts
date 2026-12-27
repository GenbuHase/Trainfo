import type { Station } from '../../../types';

export const SHINTETSU_ARIMA_STATIONS: Station[] = [
  {
    "id": "KB-01",
    "stationNumber": "KB02",
    "lineId": "shintetsu_arima",
    "number": 1,
    "name": "湊川",
    "nameKana": 'みなとがわ',
    "nameEn": 'Minatogawa',
    "lat": 34.679262,
    "lng": 135.166064,
    "transfers": [
      "神戸電鉄神戸高速線",
      "神戸市営地下鉄西神・山手線"
    ],
    "address": '兵庫県神戸市兵庫区荒田町1丁目20-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'special_rapid', 'express'],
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
    "id": "KB-02",
    "stationNumber": "KB03",
    "lineId": "shintetsu_arima",
    "number": 2,
    "name": "長田",
    "nameKana": 'ながた',
    "nameEn": 'Nagata',
    "lat": 34.681632,
    "lng": 135.149652,
    "transfers": [],
    "address": '兵庫県神戸市長田区長田天神町2丁目10-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "KB-03",
    "stationNumber": "KB04",
    "lineId": "shintetsu_arima",
    "number": 3,
    "name": "丸山",
    "nameKana": 'まるやま',
    "nameEn": 'Maruyama',
    "lat": 34.685785,
    "lng": 135.144146,
    "transfers": [],
    "address": '兵庫県神戸市長田区滝谷町3丁目8-1',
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
    "id": "KB-04",
    "stationNumber": "KB05",
    "lineId": "shintetsu_arima",
    "number": 4,
    "name": "鵯越",
    "nameKana": 'ひよどりごえ',
    "nameEn": 'Hiyodorigoe',
    "lat": 34.692858,
    "lng": 135.142502,
    "transfers": [],
    "address": '兵庫県神戸市兵庫区里山町651-3',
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
    "id": "KB-05",
    "stationNumber": "KB06",
    "lineId": "shintetsu_arima",
    "number": 5,
    "name": "鈴蘭台",
    "nameKana": 'すずらんだい',
    "nameEn": 'Suzurandai',
    "lat": 34.723842,
    "lng": 135.145889,
    "transfers": [
      "神戸電鉄粟生線"
    ],
    "address": '兵庫県神戸市北区鈴蘭台北町1丁目7-17',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'special_rapid', 'express'],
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
    "id": "KB-06",
    "stationNumber": "KB07",
    "lineId": "shintetsu_arima",
    "number": 6,
    "name": "北鈴蘭台",
    "nameKana": 'きたすずらんだい',
    "nameEn": 'Kitasuzurandai',
    "lat": 34.739189,
    "lng": 135.151931,
    "transfers": [],
    "address": '兵庫県神戸市北区甲栄台4丁目1-13',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'special_rapid', 'express'],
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
    "id": "KB-07",
    "stationNumber": "KB08",
    "lineId": "shintetsu_arima",
    "number": 7,
    "name": "山の街",
    "nameKana": 'やまのまち',
    "nameEn": 'Yamanomachi',
    "lat": 34.746358,
    "lng": 135.153112,
    "transfers": [],
    "address": '兵庫県神戸市北区緑町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'special_rapid', 'express'],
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
    "id": "KB-08",
    "stationNumber": "KB09",
    "lineId": "shintetsu_arima",
    "number": 8,
    "name": "箕谷",
    "nameKana": 'みのたに',
    "nameEn": 'Minotani',
    "lat": 34.756989,
    "lng": 135.155794,
    "transfers": [],
    "address": '兵庫県神戸市北区山田町下谷上字箕谷27-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "KB-09",
    "stationNumber": "KB10",
    "lineId": "shintetsu_arima",
    "number": 9,
    "name": "谷上",
    "nameKana": 'たにがみ',
    "nameEn": 'Tanigami',
    "lat": 34.761794,
    "lng": 135.171407,
    "transfers": [
      "神戸市営地下鉄北神線"
    ],
    "address": '兵庫県神戸市北区谷上東町1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'special_rapid', 'express'],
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
    "id": "KB-10",
    "stationNumber": "KB11",
    "lineId": "shintetsu_arima",
    "number": 10,
    "name": "花山",
    "nameKana": 'はなやま',
    "nameEn": 'Hanayama',
    "lat": 34.769714,
    "lng": 135.187261,
    "transfers": [],
    "address": '兵庫県神戸市北区花山台1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KB-11",
    "stationNumber": "KB12",
    "lineId": "shintetsu_arima",
    "number": 11,
    "name": "大池",
    "nameKana": 'おおいけ',
    "nameEn": 'Ooike',
    "lat": 34.781056,
    "lng": 135.19884,
    "transfers": [],
    "address": '兵庫県神戸市北区西大池1丁目2-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KB-12",
    "stationNumber": "KB13",
    "lineId": "shintetsu_arima",
    "number": 12,
    "name": "神鉄六甲",
    "nameKana": 'しんてつろっこう',
    "nameEn": 'Shintetsu-Rokko',
    "lat": 34.785389,
    "lng": 135.206313,
    "transfers": [],
    "address": '兵庫県神戸市北区有野町唐櫃3039-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "KB-13",
    "stationNumber": "KB14",
    "lineId": "shintetsu_arima",
    "number": 13,
    "name": "唐櫃台",
    "nameKana": 'からとだい',
    "nameEn": 'Karatodai',
    "lat": 34.790324,
    "lng": 135.211465,
    "transfers": [],
    "address": '兵庫県神戸市北区唐櫃台2丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KB-14",
    "stationNumber": "KB15",
    "lineId": "shintetsu_arima",
    "number": 14,
    "name": "有馬口",
    "nameKana": 'ありまぐち',
    "nameEn": 'Arimaguchi',
    "lat": 34.796459,
    "lng": 135.220759,
    "transfers": [
      "神戸電鉄三田線"
    ],
    "address": '兵庫県神戸市北区有野町唐櫃127-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express'],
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
    "id": "KB-15",
    "stationNumber": "KB16",
    "lineId": "shintetsu_arima",
    "number": 15,
    "name": "有馬温泉",
    "nameKana": 'ありまおんせん',
    "nameEn": 'Arima Onsen',
    "lat": 34.799253,
    "lng": 135.246166,
    "transfers": [],
    "address": '兵庫県神戸市北区有馬町字ウツギ谷',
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
  }
];
