import type { Station } from '../../../types';

export const MEITETSU_TOKONAME_STATIONS: Station[] = [
  {
    "id": "TA-01",
    "stationNumber": "NH33",
    "lineId": "meitetsu_tokoname",
    "number": 1,
    "name": "神宮前",
    "nameKana": 'じんぐうまえ',
    "nameEn": 'Jingū-mae',
    "lat": 35.125591,
    "lng": 136.912502,
    "transfers": [
      "名鉄名古屋本線"
    ],
    "address": '愛知県名古屋市熱田区三本松町18-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'mu_sky'],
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
    "id": "TA-02",
    "stationNumber": "TA01",
    "lineId": "meitetsu_tokoname",
    "number": 2,
    "name": "豊田本町",
    "nameKana": 'とよだほんまち',
    "nameEn": 'Toyoda Honmachi',
    "lat": 35.113293,
    "lng": 136.910648,
    "transfers": [],
    "address": '愛知県名古屋市南区豊一丁目26番17号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-03",
    "stationNumber": "TA02",
    "lineId": "meitetsu_tokoname",
    "number": 3,
    "name": "道徳",
    "nameKana": 'どうとく',
    "nameEn": 'Dotoku',
    "lat": 35.105643,
    "lng": 136.909414,
    "transfers": [],
    "address": '愛知県名古屋市南区豊田1丁目12番10号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-04",
    "stationNumber": "TA03",
    "lineId": "meitetsu_tokoname",
    "number": 4,
    "name": "大江",
    "nameKana": 'おおえ',
    "nameEn": 'Ōe',
    "lat": 35.093505,
    "lng": 136.912789,
    "transfers": [
      "名鉄築港線"
    ],
    "address": '愛知県名古屋市南区加福本通2丁目8-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "TA-05",
    "stationNumber": "TA04",
    "lineId": "meitetsu_tokoname",
    "number": 5,
    "name": "大同町",
    "nameKana": 'だいどうちょう',
    "nameEn": 'Daidocho',
    "lat": 35.080084,
    "lng": 136.909355,
    "transfers": [],
    "address": '愛知県名古屋市南区大同町3丁目1番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "TA-06",
    "stationNumber": "TA05",
    "lineId": "meitetsu_tokoname",
    "number": 6,
    "name": "柴田",
    "nameKana": 'しばた',
    "nameEn": 'Shibata',
    "lat": 35.072407,
    "lng": 136.909057,
    "transfers": [],
    "address": '愛知県名古屋市南区元柴田東町二丁目5番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-07",
    "stationNumber": "TA06",
    "lineId": "meitetsu_tokoname",
    "number": 7,
    "name": "名和",
    "nameKana": 'なわ',
    "nameEn": 'Nawa',
    "lat": 35.060747,
    "lng": 136.911835,
    "transfers": [],
    "address": '愛知県東海市名和町四番割81番地7',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-08",
    "stationNumber": "TA07",
    "lineId": "meitetsu_tokoname",
    "number": 8,
    "name": "聚楽園",
    "nameKana": 'しゅうらくえん',
    "nameEn": 'Shurakuen',
    "lat": 35.042692,
    "lng": 136.903002,
    "transfers": [],
    "address": '愛知県東海市荒尾町リノ割235番地3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "TA-09",
    "stationNumber": "TA08",
    "lineId": "meitetsu_tokoname",
    "number": 9,
    "name": "新日鉄前",
    "nameKana": 'しんにってつまえ',
    "nameEn": 'Shin Nittetsu Mae',
    "lat": 35.034917,
    "lng": 136.899324,
    "transfers": [],
    "address": '愛知県東海市東海町2丁目6-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-10",
    "stationNumber": "TA09",
    "lineId": "meitetsu_tokoname",
    "number": 10,
    "name": "太田川",
    "nameKana": 'おおたがわ',
    "nameEn": 'Otagawa',
    "lat": 35.020525,
    "lng": 136.892777,
    "transfers": [
      "名鉄河和線"
    ],
    "address": '愛知県東海市大田町後田1148',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'mu_sky'],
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
    "id": "TA-11",
    "stationNumber": "TA10",
    "lineId": "meitetsu_tokoname",
    "number": 11,
    "name": "尾張横須賀",
    "nameKana": 'おわりよこすか',
    "nameEn": 'Owari Yokosuka',
    "lat": 35.010287,
    "lng": 136.885804,
    "transfers": [],
    "address": '愛知県東海市養父町北反田13番地2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'mu_sky'],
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
    "id": "TA-12",
    "stationNumber": "TA11",
    "lineId": "meitetsu_tokoname",
    "number": 12,
    "name": "寺本",
    "nameKana": 'てらもと',
    "nameEn": 'Teramoto',
    "lat": 35.000051,
    "lng": 136.875085,
    "transfers": [],
    "address": '愛知県知多市八幡字西水代135-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "TA-13",
    "stationNumber": "TA12",
    "lineId": "meitetsu_tokoname",
    "number": 13,
    "name": "朝倉",
    "nameKana": 'あさくら',
    "nameEn": 'Asakura',
    "lat": 34.993564,
    "lng": 136.863101,
    "transfers": [],
    "address": '愛知県知多市緑町25-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'mu_sky'],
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
    "id": "TA-14",
    "stationNumber": "TA13",
    "lineId": "meitetsu_tokoname",
    "number": 14,
    "name": "古見",
    "nameKana": 'こみ',
    "nameEn": 'Komi',
    "lat": 34.987958,
    "lng": 136.856971,
    "transfers": [],
    "address": '愛知県知多市新知字森下29番地3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "TA-15",
    "stationNumber": "TA14",
    "lineId": "meitetsu_tokoname",
    "number": 15,
    "name": "長浦",
    "nameKana": 'ながうら',
    "nameEn": 'Nagaura',
    "lat": 34.978339,
    "lng": 136.847694,
    "transfers": [],
    "address": '愛知県知多市長浦一丁目400番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-16",
    "stationNumber": "TA15",
    "lineId": "meitetsu_tokoname",
    "number": 16,
    "name": "日長",
    "nameKana": 'ひなが',
    "nameEn": 'Hinaga',
    "lat": 34.961678,
    "lng": 136.832153,
    "transfers": [],
    "address": '愛知県知多市日長字森下108番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-17",
    "stationNumber": "TA16",
    "lineId": "meitetsu_tokoname",
    "number": 17,
    "name": "新舞子",
    "nameKana": 'しんまいこ',
    "nameEn": 'Shin Maiko',
    "lat": 34.949485,
    "lng": 136.82865,
    "transfers": [],
    "address": '愛知県知多市新舞子字大瀬55-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'mu_sky'],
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
    "id": "TA-18",
    "stationNumber": "TA17",
    "lineId": "meitetsu_tokoname",
    "number": 18,
    "name": "大野町",
    "nameKana": 'おおのまち',
    "nameEn": 'Onomachi',
    "lat": 34.935272,
    "lng": 136.827401,
    "transfers": [],
    "address": '愛知県常滑市大野町五丁目170番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "TA-19",
    "stationNumber": "TA18",
    "lineId": "meitetsu_tokoname",
    "number": 19,
    "name": "西ノ口",
    "nameKana": 'にしのくち',
    "nameEn": 'Nishinokuchi',
    "lat": 34.924474,
    "lng": 136.826839,
    "transfers": [],
    "address": '愛知県常滑市住吉町4丁目131番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-20",
    "stationNumber": "TA19",
    "lineId": "meitetsu_tokoname",
    "number": 20,
    "name": "蒲池",
    "nameKana": 'かばいけ',
    "nameEn": 'Kabaike',
    "lat": 34.915538,
    "lng": 136.825627,
    "transfers": [],
    "address": '愛知県常滑市蒲池町5丁目105',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-21",
    "stationNumber": "TA20",
    "lineId": "meitetsu_tokoname",
    "number": 21,
    "name": "榎戸",
    "nameKana": 'えのきど',
    "nameEn": 'Enokido',
    "lat": 34.904981,
    "lng": 136.828199,
    "transfers": [],
    "address": '愛知県常滑市港町六丁目208番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-22",
    "stationNumber": "TA21",
    "lineId": "meitetsu_tokoname",
    "number": 22,
    "name": "多屋",
    "nameKana": 'たや',
    "nameEn": 'Taya',
    "lat": 34.89631,
    "lng": 136.831141,
    "transfers": [],
    "address": '愛知県常滑市多屋町5丁目160',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "TA-23",
    "stationNumber": "TA22",
    "lineId": "meitetsu_tokoname",
    "number": 23,
    "name": "常滑",
    "nameKana": 'とこなめ',
    "nameEn": 'Tokoname',
    "lat": 34.8906,
    "lng": 136.835436,
    "transfers": [
      "名鉄空港線"
    ],
    "address": '愛知県常滑市鯉江本町5丁目141-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'mu_sky'],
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
