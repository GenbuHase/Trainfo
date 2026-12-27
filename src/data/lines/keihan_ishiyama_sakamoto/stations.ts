import type { Station } from '../../../types';

export const KEIHAN_ISHIYAMA_SAKAMOTO_STATIONS: Station[] = [
  {
    "id": "OTI-01",
    "stationNumber": "OT01",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 1,
    "name": "石山寺",
    "nameKana": 'いしやまでら',
    "nameEn": 'Ishiyamadera',
    "lat": 34.967286,
    "lng": 135.903425,
    "transfers": [],
    "address": '滋賀県大津市螢谷5-13',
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
    "id": "OTI-02",
    "stationNumber": "OT02",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 2,
    "name": "唐橋前",
    "nameKana": 'からはしまえ',
    "nameEn": 'Karahashimae',
    "lat": 34.973624,
    "lng": 135.903087,
    "transfers": [],
    "address": '滋賀県大津市鳥居川町7-10',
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
    "id": "OTI-03",
    "stationNumber": "OT03",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 3,
    "name": "京阪石山",
    "nameKana": 'けいはんいしやま',
    "nameEn": 'Keihan-ishiyama',
    "lat": 34.979615,
    "lng": 135.899318,
    "transfers": [
      "JR琵琶湖線"
    ],
    "address": '滋賀県大津市粟津町2-28',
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
    "id": "OTI-04",
    "stationNumber": "OT04",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 4,
    "name": "粟津",
    "nameKana": 'あわづ',
    "nameEn": 'Awazu',
    "lat": 34.985025,
    "lng": 135.895536,
    "transfers": [],
    "address": '滋賀県大津市別保1丁目7-6',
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
    "id": "OTI-05",
    "stationNumber": "OT05",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 5,
    "name": "瓦ヶ浜",
    "nameKana": 'かわらがはま',
    "nameEn": 'Kawaragahama',
    "lat": 34.988546,
    "lng": 135.894091,
    "transfers": [],
    "address": '滋賀県大津市中庄1丁目23-16',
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
    "id": "OTI-06",
    "stationNumber": "OT06",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 6,
    "name": "中ノ庄",
    "nameKana": 'なかのしょう',
    "nameEn": 'Nakanosho',
    "lat": 34.9913,
    "lng": 135.891487,
    "transfers": [],
    "address": '滋賀県大津市中庄2丁目16-2',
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
    "id": "OTI-07",
    "stationNumber": "OT07",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 7,
    "name": "膳所本町",
    "nameKana": 'ぜぜほんまち',
    "nameEn": 'Zeze-hommachi',
    "lat": 34.995112,
    "lng": 135.889291,
    "transfers": [],
    "address": '滋賀県大津市膳所2丁目8-5',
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
    "id": "OTI-08",
    "stationNumber": "OT08",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 8,
    "name": "錦",
    "nameKana": 'にしき',
    "nameEn": 'Nishiki',
    "lat": 34.997562,
    "lng": 135.885895,
    "transfers": [],
    "address": '滋賀県大津市昭和町2-8',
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
    "id": "OTI-09",
    "stationNumber": "OT09",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 9,
    "name": "京阪膳所",
    "nameKana": 'けいはんぜぜ',
    "nameEn": 'Keihan-zeze',
    "lat": 34.999736,
    "lng": 135.880966,
    "transfers": [
      "JR琵琶湖線"
    ],
    "address": '滋賀県大津市馬場2丁目11-6',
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
    "id": "OTI-10",
    "stationNumber": "OT10",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 10,
    "name": "石場",
    "nameKana": 'いしば',
    "nameEn": 'Ishiba',
    "lat": 35.004942,
    "lng": 135.87539,
    "transfers": [],
    "address": '滋賀県大津市松本2丁目15-6',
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
    "id": "OTI-11",
    "stationNumber": "OT11",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 11,
    "name": "島ノ関",
    "nameKana": 'しまのせき',
    "nameEn": 'Shimanoseki',
    "lat": 35.007814,
    "lng": 135.870746,
    "transfers": [],
    "address": '滋賀県大津市島の関10-7',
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
    "id": "OTI-12",
    "stationNumber": "OT12",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 12,
    "name": "びわ湖浜大津",
    "nameKana": 'びわこはまおおつ',
    "nameEn": 'Biwako-hamaotsu',
    "lat": 35.011158,
    "lng": 135.864438,
    "transfers": [
      "京阪京津線"
    ],
    "address": '滋賀県大津市浜大津1丁目3-8',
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
    "id": "OTI-13",
    "stationNumber": "OT13",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 13,
    "name": "三井寺",
    "nameKana": 'みいでら',
    "nameEn": 'Miidera',
    "lat": 35.013053,
    "lng": 135.859548,
    "transfers": [],
    "address": '滋賀県大津市浜大津3丁目6-12',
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
    "id": "OTI-14",
    "stationNumber": "OT14",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 14,
    "name": "大津市役所前",
    "nameKana": 'おおつしやくしょまえ',
    "nameEn": 'Otsu-shiyakusho-mae',
    "lat": 35.018371,
    "lng": 135.855379,
    "transfers": [],
    "address": '滋賀県大津市御陵町5-1',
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
    "id": "OTI-15",
    "stationNumber": "OT15",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 15,
    "name": "京阪大津京",
    "nameKana": 'けいはんおおつきょう',
    "nameEn": 'Keihan-otsukyo',
    "lat": 35.023199,
    "lng": 135.855547,
    "transfers": [
      "JR湖西線"
    ],
    "address": '滋賀県大津市皇子が丘2丁目5-1',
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
    "id": "OTI-16",
    "stationNumber": "OT16",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 16,
    "name": "近江神宮前",
    "nameKana": 'おうみじんぐうまえ',
    "nameEn": 'Omi-jingu-mae',
    "lat": 35.028173,
    "lng": 135.855725,
    "transfers": [],
    "address": '滋賀県大津市錦織2丁目7-16',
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
    "id": "OTI-17",
    "stationNumber": "OT17",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 17,
    "name": "南滋賀",
    "nameKana": 'みなみしが',
    "nameEn": 'Minami-shiga',
    "lat": 35.036643,
    "lng": 135.857542,
    "transfers": [],
    "address": '滋賀県大津市南志賀3丁目9-8',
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
    "id": "OTI-18",
    "stationNumber": "OT18",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 18,
    "name": "滋賀里",
    "nameKana": 'しがさと',
    "nameEn": 'Shigasato',
    "lat": 35.043158,
    "lng": 135.858947,
    "transfers": [],
    "address": '滋賀県大津市見世2丁目14-7',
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
    "id": "OTI-19",
    "stationNumber": "OT19",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 19,
    "name": "穴太",
    "nameKana": 'あのお',
    "nameEn": 'Anoo',
    "lat": 35.055599,
    "lng": 135.864712,
    "transfers": [],
    "address": '滋賀県大津市穴太2丁目8-1',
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
    "id": "OTI-20",
    "stationNumber": "OT20",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 20,
    "name": "松ノ馬場",
    "nameKana": 'まつのばんば',
    "nameEn": 'Matsunobamba',
    "lat": 35.065558,
    "lng": 135.870394,
    "transfers": [],
    "address": '滋賀県大津市坂本2丁目10-66',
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
    "id": "OTI-21",
    "stationNumber": "OT21",
    "lineId": "keihan_ishiyama_sakamoto",
    "number": 21,
    "name": "坂本比叡山口",
    "nameKana": 'さかもとひえいざんぐち',
    "nameEn": 'Sakamoto-hieizanguchi',
    "lat": 35.07047,
    "lng": 135.871395,
    "transfers": [
      "坂本ケーブル"
    ],
    "address": '滋賀県大津市坂本4丁目12-35',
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
