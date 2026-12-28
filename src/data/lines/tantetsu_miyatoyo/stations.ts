import type { Station } from '../../../types';

export const TANTETSU_MIYATOYO_STATIONS: Station[] = [
  {
    "id": "KTR-T-01",
    "stationNumber": "M14",
    "lineId": "tantetsu_miyatoyo",
    "number": 1,
    "name": "宮津",
    "nameKana": 'みやづ',
    "nameEn": 'Miyazu',
    "lat": 35.53425,
    "lng": 135.199734,
    "transfers": [
      "京都丹後鉄道宮福線",
      "京都丹後鉄道宮舞線"
    ],
    "address": '京都府宮津市字鶴賀2065-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-02",
    "stationNumber": "T15",
    "lineId": "tantetsu_miyatoyo",
    "number": 2,
    "name": "天橋立",
    "nameKana": 'あまのはしだて',
    "nameEn": 'Amanohashidate',
    "lat": 35.5576,
    "lng": 135.182442,
    "transfers": [
      "天橋立ケーブル"
    ],
    "address": '京都府宮津市字文珠314-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-03",
    "stationNumber": "T16",
    "lineId": "tantetsu_miyatoyo",
    "number": 3,
    "name": "岩滝口",
    "nameKana": 'いわたきぐち',
    "nameEn": 'Iwatakiguchi',
    "lat": 35.550378,
    "lng": 135.151131,
    "transfers": [],
    "address": '京都府宮津市字須津705-4',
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
    "id": "KTR-T-04",
    "stationNumber": "T17",
    "lineId": "tantetsu_miyatoyo",
    "number": 4,
    "name": "与謝野",
    "nameKana": 'よさの',
    "nameEn": 'Yosano',
    "lat": 35.543348,
    "lng": 135.126268,
    "transfers": [],
    "address": '京都府与謝郡与謝野町字下山田1332',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-05",
    "stationNumber": "T18",
    "lineId": "tantetsu_miyatoyo",
    "number": 5,
    "name": "京丹後大宮",
    "nameKana": 'きょうたんごおおみや',
    "nameEn": 'Kyōtango-Ōmiya',
    "lat": 35.579334,
    "lng": 135.094144,
    "transfers": [],
    "address": '京都府京丹後市大宮町口大野380-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-06",
    "stationNumber": "T19",
    "lineId": "tantetsu_miyatoyo",
    "number": 6,
    "name": "峰山",
    "nameKana": 'みねやま',
    "nameEn": 'Mineyama',
    "lat": 35.625705,
    "lng": 135.072237,
    "transfers": [],
    "address": '京都府京丹後市峰山町杉谷992-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-07",
    "stationNumber": "T20",
    "lineId": "tantetsu_miyatoyo",
    "number": 7,
    "name": "網野",
    "nameKana": 'あみの',
    "nameEn": 'Amino',
    "lat": 35.667344,
    "lng": 135.025452,
    "transfers": [],
    "address": '京都府京丹後市網野町下岡119-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-08",
    "stationNumber": "T21",
    "lineId": "tantetsu_miyatoyo",
    "number": 8,
    "name": "夕日ヶ浦木津温泉",
    "nameKana": 'ゆうひがうらきつおんせん',
    "nameEn": 'Yūhigaura-Kitsu-onsen',
    "lat": 35.649956,
    "lng": 134.972439,
    "transfers": [],
    "address": '京都府京丹後市網野町木津71-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-09",
    "stationNumber": "T22",
    "lineId": "tantetsu_miyatoyo",
    "number": 9,
    "name": "小天橋",
    "nameKana": 'しょうてんきょう',
    "nameEn": 'Shōtenkyō',
    "lat": 35.630629,
    "lng": 134.928876,
    "transfers": [],
    "address": '京都府京丹後市久美浜町浦明220-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-10",
    "stationNumber": "T23",
    "lineId": "tantetsu_miyatoyo",
    "number": 10,
    "name": "かぶと山",
    "nameKana": 'かぶとやま',
    "nameEn": 'Kabutoyama',
    "lat": 35.606779,
    "lng": 134.919826,
    "transfers": [],
    "address": '京都府京丹後市久美浜町甲山1508-2',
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
    "id": "KTR-T-11",
    "stationNumber": "T24",
    "lineId": "tantetsu_miyatoyo",
    "number": 11,
    "name": "久美浜",
    "nameKana": 'くみはま',
    "nameEn": 'Kumihama',
    "lat": 35.602319,
    "lng": 134.89497,
    "transfers": [],
    "address": '京都府京丹後市久美浜町772',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "KTR-T-12",
    "stationNumber": "T25",
    "lineId": "tantetsu_miyatoyo",
    "number": 12,
    "name": "コウノトリの郷",
    "nameKana": 'こうのとりのさと',
    "nameEn": 'Kōnotori-no-sato',
    "lat": 35.552818,
    "lng": 134.836236,
    "transfers": [],
    "address": '兵庫県豊岡市日撫324',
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
    "id": "KTR-T-13",
    "stationNumber": "T26",
    "lineId": "tantetsu_miyatoyo",
    "number": 13,
    "name": "豊岡",
    "nameKana": 'とよおか',
    "nameEn": 'Toyooka',
    "lat": 35.544757,
    "lng": 134.813406,
    "transfers": [
      "JR山陰本線（園部～城崎温泉）"
    ],
    "address": '兵庫県豊岡市大手町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
