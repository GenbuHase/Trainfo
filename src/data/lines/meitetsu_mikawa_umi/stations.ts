import type { Station } from '../../../types';

export const MEITETSU_MIKAWA_UMI_STATIONS: Station[] = [
  {
    "id": "MU-01",
    "stationNumber": "NH19",
    "lineId": "meitetsu_mikawa_umi",
    "number": 1,
    "name": "知立",
    "nameKana": 'ちりゅう',
    "nameEn": 'Chiryuu',
    "lat": 35.005847,
    "lng": 137.039909,
    "transfers": [
      "名鉄名古屋本線",
      "名鉄三河線（山線）"
    ],
    "address": '愛知県知立市栄2丁目60',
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
    "id": "MU-02",
    "stationNumber": "MU01",
    "lineId": "meitetsu_mikawa_umi",
    "number": 2,
    "name": "重原",
    "nameKana": 'しげはら',
    "nameEn": 'Shigehara',
    "lat": 34.995069,
    "lng": 137.024148,
    "transfers": [],
    "address": '愛知県知立市上重原町本郷4-4',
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
    "id": "MU-03",
    "stationNumber": "MU02",
    "lineId": "meitetsu_mikawa_umi",
    "number": 3,
    "name": "刈谷",
    "nameKana": 'かりや',
    "nameEn": 'Kariya',
    "lat": 34.990842,
    "lng": 137.00882,
    "transfers": [
      "JR東海道本線（豊橋～米原）"
    ],
    "address": '愛知県刈谷市桜町一丁目',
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
    "id": "MU-04",
    "stationNumber": "MU03",
    "lineId": "meitetsu_mikawa_umi",
    "number": 4,
    "name": "刈谷市",
    "nameKana": 'かりやし',
    "nameEn": 'Kariyashi',
    "lat": 34.984662,
    "lng": 136.993787,
    "transfers": [],
    "address": '愛知県刈谷市広小路3丁目504-1',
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
    "id": "MU-05",
    "stationNumber": "MU04",
    "lineId": "meitetsu_mikawa_umi",
    "number": 5,
    "name": "小垣江",
    "nameKana": 'おがきえ',
    "nameEn": 'Ogakie',
    "lat": 34.96369,
    "lng": 136.995383,
    "transfers": [],
    "address": '愛知県刈谷市小垣江町下半ノ木20番地3',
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
    "id": "MU-06",
    "stationNumber": "MU05",
    "lineId": "meitetsu_mikawa_umi",
    "number": 6,
    "name": "吉浜",
    "nameKana": 'よしはま',
    "nameEn": 'Yoshihama',
    "lat": 34.946422,
    "lng": 136.989015,
    "transfers": [],
    "address": '愛知県高浜市屋敷町1丁目2-30',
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
    "id": "MU-07",
    "stationNumber": "MU06",
    "lineId": "meitetsu_mikawa_umi",
    "number": 7,
    "name": "三河高浜",
    "nameKana": 'みかわたかはま',
    "nameEn": 'Mikawa Takahama',
    "lat": 34.930574,
    "lng": 136.990096,
    "transfers": [],
    "address": '愛知県高浜市春日町5丁目3-1',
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
    "id": "MU-08",
    "stationNumber": "MU07",
    "lineId": "meitetsu_mikawa_umi",
    "number": 8,
    "name": "高浜港",
    "nameKana": 'たかはまみなと',
    "nameEn": 'Takahama-minato',
    "lat": 34.921182,
    "lng": 136.98932,
    "transfers": [],
    "address": '愛知県高浜市青木町6丁目3-1',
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
    "id": "MU-09",
    "stationNumber": "MU08",
    "lineId": "meitetsu_mikawa_umi",
    "number": 9,
    "name": "北新川",
    "nameKana": 'きたしんかわ',
    "nameEn": 'Kita Shinkawa',
    "lat": 34.906102,
    "lng": 136.992475,
    "transfers": [],
    "address": '愛知県碧南市久沓町4丁目19',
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
    "id": "MU-10",
    "stationNumber": "MU09",
    "lineId": "meitetsu_mikawa_umi",
    "number": 10,
    "name": "新川町",
    "nameKana": 'しんかわまち',
    "nameEn": 'Shinkawa-machi',
    "lat": 34.896586,
    "lng": 136.990322,
    "transfers": [],
    "address": '愛知県碧南市新川町三丁目113番地',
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
    "id": "MU-11",
    "stationNumber": "MU10",
    "lineId": "meitetsu_mikawa_umi",
    "number": 11,
    "name": "碧南中央",
    "nameKana": 'へきなんちゅうおう',
    "nameEn": 'Hekinan-chūō',
    "lat": 34.887228,
    "lng": 136.98946,
    "transfers": [],
    "address": '愛知県碧南市栄町3丁目59',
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
    "id": "MU-12",
    "stationNumber": "MU11",
    "lineId": "meitetsu_mikawa_umi",
    "number": 12,
    "name": "碧南",
    "nameKana": 'へきなん',
    "nameEn": 'Hekinan',
    "lat": 34.873822,
    "lng": 136.985615,
    "transfers": [],
    "address": '愛知県碧南市中町5丁目48',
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
