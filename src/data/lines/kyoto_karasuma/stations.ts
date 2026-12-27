import type { Station } from '../../../types';

export const KYOTO_KARASUMA_STATIONS: Station[] = [
  {
    "id": "KYK-01",
    "stationNumber": "K01",
    "lineId": "kyoto_karasuma",
    "number": 1,
    "name": "国際会館",
    "nameKana": 'こくさいかいかん',
    "nameEn": 'Kokusaikaikan',
    "lat": 35.062921,
    "lng": 135.785117,
    "transfers": [],
    "address": '京都府京都市左京区岩倉大鷺町',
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
    "id": "KYK-02",
    "stationNumber": "K02",
    "lineId": "kyoto_karasuma",
    "number": 2,
    "name": "松ヶ崎",
    "nameKana": 'まつがさき',
    "nameEn": 'Matsugasaki',
    "lat": 35.051564,
    "lng": 135.776064,
    "transfers": [],
    "address": '京都府京都市左京区松ケ崎六ノ坪町',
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
    "id": "KYK-03",
    "stationNumber": "K03",
    "lineId": "kyoto_karasuma",
    "number": 3,
    "name": "北山",
    "nameKana": 'きたやま',
    "nameEn": 'Kitayama',
    "lat": 35.051278,
    "lng": 135.765173,
    "transfers": [],
    "address": '京都府京都市左京区下鴨半木町',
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
    "id": "KYK-04",
    "stationNumber": "K04",
    "lineId": "kyoto_karasuma",
    "number": 4,
    "name": "北大路",
    "nameKana": 'きたおおじ',
    "nameEn": 'Kitaoji',
    "lat": 35.044571,
    "lng": 135.758768,
    "transfers": [],
    "address": '京都府京都市北区小山北上総町',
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
    "id": "KYK-05",
    "stationNumber": "K05",
    "lineId": "kyoto_karasuma",
    "number": 5,
    "name": "鞍馬口",
    "nameKana": 'くらまぐち',
    "nameEn": 'Kuramaguchi',
    "lat": 35.037185,
    "lng": 135.759359,
    "transfers": [],
    "address": '京都府京都市上京区上御霊中町地先',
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
    "id": "KYK-06",
    "stationNumber": "K06",
    "lineId": "kyoto_karasuma",
    "number": 6,
    "name": "今出川",
    "nameKana": 'いまでがわ',
    "nameEn": 'Imadegawa',
    "lat": 35.029491,
    "lng": 135.759419,
    "transfers": [],
    "address": '京都府京都市上京区岡松町地先',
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
    "id": "KYK-07",
    "stationNumber": "K07",
    "lineId": "kyoto_karasuma",
    "number": 7,
    "name": "丸太町",
    "nameKana": 'まるたまち',
    "nameEn": 'Marutamachi',
    "lat": 35.016286,
    "lng": 135.759599,
    "transfers": [],
    "address": '京都府京都市中京区大倉町',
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
    "id": "KYK-08",
    "stationNumber": "K08",
    "lineId": "kyoto_karasuma",
    "number": 8,
    "name": "烏丸御池",
    "nameKana": 'からすまおいけ',
    "nameEn": 'Karasuma Oike',
    "lat": 35.010993,
    "lng": 135.759669,
    "transfers": [
      "京都市営地下鉄東西線"
    ],
    "address": '京都府京都市中京区虎屋町',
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
    "id": "KYK-09",
    "stationNumber": "K09",
    "lineId": "kyoto_karasuma",
    "number": 9,
    "name": "四条",
    "nameKana": 'しじょう',
    "nameEn": 'Shijō',
    "lat": 35.002518,
    "lng": 135.759588,
    "transfers": [
      "阪急京都本線"
    ],
    "address": '京都府京都市下京区二帖半敷町地先',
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
    "id": "KYK-10",
    "stationNumber": "K10",
    "lineId": "kyoto_karasuma",
    "number": 10,
    "name": "五条",
    "nameKana": 'ごじょう',
    "nameEn": 'Gojō',
    "lat": 34.994979,
    "lng": 135.75965,
    "transfers": [],
    "address": '京都府京都市下京区大坂町',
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
    "id": "KYK-11",
    "stationNumber": "K11",
    "lineId": "kyoto_karasuma",
    "number": 11,
    "name": "京都",
    "nameKana": 'きょうと',
    "nameEn": 'Kyoto',
    "lat": 34.986191,
    "lng": 135.760122,
    "transfers": [
      "JR東海道新幹線",
      "JR琵琶湖線",
      "JR京都線",
      "JR奈良線",
      "JR嵯峨野線",
      "近鉄京都線"
    ],
    "address": '京都府京都市下京区東塩小路釜殿町',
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
    "id": "KYK-12",
    "stationNumber": "K12",
    "lineId": "kyoto_karasuma",
    "number": 12,
    "name": "九条",
    "nameKana": 'くじょう',
    "nameEn": 'Kujo',
    "lat": 34.979169,
    "lng": 135.759778,
    "transfers": [],
    "address": '京都府京都市南区東九条南烏丸町',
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
    "id": "KYK-13",
    "stationNumber": "K13",
    "lineId": "kyoto_karasuma",
    "number": 13,
    "name": "十条",
    "nameKana": 'じゅうじょう',
    "nameEn": 'Jujo',
    "lat": 34.972617,
    "lng": 135.759757,
    "transfers": [],
    "address": '京都府京都市南区東九条南石田町',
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
    "id": "KYK-14",
    "stationNumber": "K14",
    "lineId": "kyoto_karasuma",
    "number": 14,
    "name": "くいな橋",
    "nameKana": 'くいなばし',
    "nameEn": 'Kuinabashi',
    "lat": 34.962292,
    "lng": 135.756998,
    "transfers": [],
    "address": '京都府京都市伏見区竹田中島町',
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
    "id": "KYK-15",
    "stationNumber": "K15",
    "lineId": "kyoto_karasuma",
    "number": 15,
    "name": "竹田",
    "nameKana": 'たけだ',
    "nameEn": 'Takeda',
    "lat": 34.956318,
    "lng": 135.756142,
    "transfers": [
      "近鉄京都線"
    ],
    "address": '京都府京都市伏見区竹田桶ノ井町',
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
