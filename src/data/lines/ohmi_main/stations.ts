import type { Station } from '../../../types';

export const OHMI_MAIN_STATIONS: Station[] = [
  {
    "id": "OHM-01",
    "lineId": "ohmi_main",
    "number": 1,
    "name": "米原",
    "nameKana": 'まいばら',
    "nameEn": 'Maibara',
    "lat": 35.314181,
    "lng": 136.290298,
    "transfers": [
      "JR東海道新幹線",
      "JR東海道本線（豊橋～米原）",
      "JR琵琶湖線",
      "JR北陸本線（米原～敦賀）"
    ],
    "address": '滋賀県米原市米原',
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
    "id": "OHM-02",
    "lineId": "ohmi_main",
    "number": 2,
    "name": "フジテック前",
    "nameKana": 'ふじてっくまえ',
    "nameEn": 'Fujitec-mae',
    "lat": 35.29432,
    "lng": 136.285429,
    "transfers": [],
    "address": '滋賀県彦根市甲田町356',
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
    "id": "OHM-03",
    "lineId": "ohmi_main",
    "number": 3,
    "name": "鳥居本",
    "nameKana": 'とりいもと',
    "nameEn": 'Toriimoto',
    "lat": 35.284589,
    "lng": 136.282968,
    "transfers": [],
    "address": '滋賀県彦根市鳥居本町647',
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
    "id": "OHM-04",
    "lineId": "ohmi_main",
    "number": 4,
    "name": "彦根",
    "nameKana": 'ひこね',
    "nameEn": 'Hikone',
    "lat": 35.272202,
    "lng": 136.263395,
    "transfers": [
      "JR琵琶湖線"
    ],
    "address": '滋賀県彦根市古沢町',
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
    "id": "OHM-05",
    "lineId": "ohmi_main",
    "number": 5,
    "name": "ひこね芹川",
    "nameKana": 'ひこねせりかわ',
    "nameEn": 'Hikoneserikawa',
    "lat": 35.262256,
    "lng": 136.260947,
    "transfers": [],
    "address": '滋賀県彦根市芹川町564-1',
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
    "id": "OHM-06",
    "lineId": "ohmi_main",
    "number": 6,
    "name": "彦根口",
    "nameKana": 'ひこねぐち',
    "nameEn": 'Hikoneguchi',
    "lat": 35.254827,
    "lng": 136.258402,
    "transfers": [],
    "address": '滋賀県彦根市西沼波町655',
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
    "id": "OHM-07",
    "lineId": "ohmi_main",
    "number": 7,
    "name": "高宮",
    "nameKana": 'たかみや',
    "nameEn": 'Takamiya',
    "lat": 35.236365,
    "lng": 136.260638,
    "transfers": [
      "近江鉄道多賀線"
    ],
    "address": '滋賀県彦根市高宮町876-1',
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
    "id": "OHM-08",
    "lineId": "ohmi_main",
    "number": 8,
    "name": "尼子",
    "nameKana": 'あまご',
    "nameEn": 'Amago',
    "lat": 35.214067,
    "lng": 136.246259,
    "transfers": [],
    "address": '滋賀県犬上郡甲良町大字尼子1712-2',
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
    "id": "OHM-09",
    "lineId": "ohmi_main",
    "number": 9,
    "name": "豊郷",
    "nameKana": 'とよさと',
    "nameEn": 'Toyosato',
    "lat": 35.197826,
    "lng": 136.230945,
    "transfers": [],
    "address": '滋賀県犬上郡豊郷町大字八目11-1',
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
    "id": "OHM-10",
    "lineId": "ohmi_main",
    "number": 10,
    "name": "愛知川",
    "nameKana": 'えちがわ',
    "nameEn": 'Echigawa',
    "lat": 35.17612,
    "lng": 136.213563,
    "transfers": [],
    "address": '滋賀県愛知郡愛荘町市895',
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
    "id": "OHM-11",
    "lineId": "ohmi_main",
    "number": 11,
    "name": "五箇荘",
    "nameKana": 'ごかしょう',
    "nameEn": 'Gokashou',
    "lat": 35.154769,
    "lng": 136.197213,
    "transfers": [],
    "address": '滋賀県東近江市五個荘小幡町467-1',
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
    "id": "OHM-12",
    "lineId": "ohmi_main",
    "number": 12,
    "name": "河辺の森",
    "nameKana": 'かわべのもり',
    "nameEn": 'Kawabenomori',
    "lat": 35.135331,
    "lng": 136.196147,
    "transfers": [],
    "address": '滋賀県東近江市建部下野町1241-2',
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
    "id": "OHM-13",
    "lineId": "ohmi_main",
    "number": 13,
    "name": "八日市",
    "nameKana": 'ようかいち',
    "nameEn": 'Yōkaichi',
    "lat": 35.11444,
    "lng": 136.19462,
    "transfers": [
      "近江鉄道八日市線"
    ],
    "address": '滋賀県東近江市八日市浜野町1-1',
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
    "id": "OHM-14",
    "lineId": "ohmi_main",
    "number": 14,
    "name": "長谷野",
    "nameKana": 'ながたにの',
    "nameEn": 'Nagatanino',
    "lat": 35.095622,
    "lng": 136.187606,
    "transfers": [],
    "address": '滋賀県東近江市今堀町813-2',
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
    "id": "OHM-15",
    "lineId": "ohmi_main",
    "number": 15,
    "name": "大学前",
    "nameKana": 'だいがくまえ',
    "nameEn": 'Daigaku-mae',
    "lat": 35.087813,
    "lng": 136.184674,
    "transfers": [],
    "address": '滋賀県東近江市布施町29-2',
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
    "id": "OHM-16",
    "lineId": "ohmi_main",
    "number": 16,
    "name": "京セラ前",
    "nameKana": 'きょうせらまえ',
    "nameEn": 'Kyocera-mae',
    "lat": 35.074884,
    "lng": 136.18037,
    "transfers": [],
    "address": '滋賀県東近江市川合町13-16',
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
    "id": "OHM-17",
    "lineId": "ohmi_main",
    "number": 17,
    "name": "桜川",
    "nameKana": 'さくらがわ',
    "nameEn": 'Sakuragawa',
    "lat": 35.064995,
    "lng": 136.187559,
    "transfers": [],
    "address": '滋賀県東近江市桜川西町78',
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
    "id": "OHM-18",
    "lineId": "ohmi_main",
    "number": 18,
    "name": "朝日大塚",
    "nameKana": 'あさひおおつか',
    "nameEn": 'Asahi Ōtsuka',
    "lat": 35.050963,
    "lng": 136.193601,
    "transfers": [],
    "address": '滋賀県東近江市大塚町315-3',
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
    "id": "OHM-19",
    "lineId": "ohmi_main",
    "number": 19,
    "name": "朝日野",
    "nameKana": 'あさひの',
    "nameEn": 'Asahino',
    "lat": 35.031574,
    "lng": 136.205744,
    "transfers": [],
    "address": '滋賀県東近江市鋳物師町903-2',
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
    "id": "OHM-20",
    "lineId": "ohmi_main",
    "number": 20,
    "name": "日野",
    "nameKana": 'ひの',
    "nameEn": 'Hino',
    "lat": 35.0123,
    "lng": 136.21943,
    "transfers": [],
    "address": '滋賀県蒲生郡日野町大字内池754-5',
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
    "id": "OHM-21",
    "lineId": "ohmi_main",
    "number": 21,
    "name": "水口松尾",
    "nameKana": 'みなくちまつお',
    "nameEn": 'Minakuchi Matsuo',
    "lat": 34.980288,
    "lng": 136.186308,
    "transfers": [],
    "address": '滋賀県甲賀市水口町水口1637-1',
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
    "id": "OHM-22",
    "lineId": "ohmi_main",
    "number": 22,
    "name": "水口",
    "nameKana": 'みなくち',
    "nameEn": 'Minakuchi',
    "lat": 34.974341,
    "lng": 136.176851,
    "transfers": [],
    "address": '滋賀県甲賀市水口町新町1丁目5-35',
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
    "id": "OHM-23",
    "lineId": "ohmi_main",
    "number": 23,
    "name": "水口石橋",
    "nameKana": 'みなくちいしばし',
    "nameEn": 'Minakuchi Ishibashi',
    "lat": 34.970172,
    "lng": 136.171484,
    "transfers": [],
    "address": '滋賀県甲賀市水口町鹿深4508-1',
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
    "id": "OHM-24",
    "lineId": "ohmi_main",
    "number": 24,
    "name": "水口城南",
    "nameKana": 'みなくちじょうなん',
    "nameEn": 'Minakuchi-Jonan',
    "lat": 34.968176,
    "lng": 136.16557,
    "transfers": [],
    "address": '滋賀県甲賀市水口町水口5668-2',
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
    "id": "OHM-25",
    "lineId": "ohmi_main",
    "number": 25,
    "name": "貴生川",
    "nameKana": 'きぶかわ',
    "nameEn": 'Kibukawa',
    "lat": 34.952196,
    "lng": 136.153783,
    "transfers": [
      "JR草津線",
      "信楽高原鐵道信楽線"
    ],
    "address": '滋賀県甲賀市水口町貴生川',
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
