import type { Station } from '../../../types';

export const MEITETSU_KOWA_STATIONS: Station[] = [
  {
    "id": "KC-01",
    "stationNumber": "TA09",
    "lineId": "meitetsu_kowa",
    "number": 1,
    "name": "太田川",
    "nameKana": 'おおたがわ',
    "nameEn": 'Otagawa',
    "lat": 35.020525,
    "lng": 136.892777,
    "transfers": [
      "名鉄常滑線"
    ],
    "address": '愛知県東海市大田町後田1148',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-02",
    "stationNumber": "KC01",
    "lineId": "meitetsu_kowa",
    "number": 2,
    "name": "高横須賀",
    "nameKana": 'たかよこすか',
    "nameEn": 'Takayokosuka',
    "lat": 35.009475,
    "lng": 136.89376,
    "transfers": [],
    "address": '愛知県東海市高横須賀町松本1番地3',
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
    "id": "KC-03",
    "stationNumber": "KC02",
    "lineId": "meitetsu_kowa",
    "number": 3,
    "name": "加木屋中ノ池",
    "nameKana": 'かぎやなかのいけ',
    "nameEn": 'Kagiya-Nakanoike',
    "lat": 35.000428,
    "lng": 136.901777,
    "transfers": [],
    "address": '愛知県東海市加木屋町唐畑46番地2',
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
    "id": "KC-04",
    "stationNumber": "KC03",
    "lineId": "meitetsu_kowa",
    "number": 4,
    "name": "南加木屋",
    "nameKana": 'みなみかぎや',
    "nameEn": 'Minami Kagiya',
    "lat": 34.988721,
    "lng": 136.906888,
    "transfers": [],
    "address": '愛知県東海市加木屋町南平井15番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-05",
    "stationNumber": "KC04",
    "lineId": "meitetsu_kowa",
    "number": 5,
    "name": "八幡新田",
    "nameKana": 'やわたしんでん',
    "nameEn": 'Yawata-shinden',
    "lat": 34.973328,
    "lng": 136.912858,
    "transfers": [],
    "address": '愛知県東海市加木屋町陀々法師43-1',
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
    "id": "KC-06",
    "stationNumber": "KC05",
    "lineId": "meitetsu_kowa",
    "number": 6,
    "name": "巽ヶ丘",
    "nameKana": 'たつみがおか',
    "nameEn": 'Tatsumigaoka',
    "lat": 34.962472,
    "lng": 136.915601,
    "transfers": [],
    "address": '愛知県知多市巽が丘三丁目134番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-07",
    "stationNumber": "KC06",
    "lineId": "meitetsu_kowa",
    "number": 7,
    "name": "白沢",
    "nameKana": 'しらさわ',
    "nameEn": 'Shirasawa',
    "lat": 34.954701,
    "lng": 136.915258,
    "transfers": [],
    "address": '愛知県知多郡阿久比町大字白沢字豊石山17番地4',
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
    "id": "KC-08",
    "stationNumber": "KC07",
    "lineId": "meitetsu_kowa",
    "number": 8,
    "name": "坂部",
    "nameKana": 'さかべ',
    "nameEn": 'Sakabe',
    "lat": 34.940484,
    "lng": 136.916724,
    "transfers": [],
    "address": '愛知県知多郡阿久比町大字卯坂字上向田35番地7',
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
    "id": "KC-09",
    "stationNumber": "KC08",
    "lineId": "meitetsu_kowa",
    "number": 9,
    "name": "阿久比",
    "nameKana": 'あぐい',
    "nameEn": 'Agui',
    "lat": 34.931151,
    "lng": 136.918446,
    "transfers": [],
    "address": '愛知県知多郡阿久比町大字阿久比字駅前1丁目13',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-10",
    "stationNumber": "KC09",
    "lineId": "meitetsu_kowa",
    "number": 10,
    "name": "植大",
    "nameKana": 'うえだい',
    "nameEn": 'Uedai',
    "lat": 34.917467,
    "lng": 136.923354,
    "transfers": [],
    "address": '愛知県知多郡阿久比町大字植大字大前田4番地3',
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
    "id": "KC-11",
    "stationNumber": "KC10",
    "lineId": "meitetsu_kowa",
    "number": 11,
    "name": "半田口",
    "nameKana": 'はんだぐち',
    "nameEn": 'Handaguchi',
    "lat": 34.908907,
    "lng": 136.925421,
    "transfers": [],
    "address": '愛知県半田市岩滑中町二丁目150番地',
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
    "id": "KC-12",
    "stationNumber": "KC11",
    "lineId": "meitetsu_kowa",
    "number": 12,
    "name": "住吉町",
    "nameKana": 'すみよしちょう',
    "nameEn": 'Sumiyoshichō',
    "lat": 34.901891,
    "lng": 136.925676,
    "transfers": [],
    "address": '愛知県半田市宮路町156-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-13",
    "stationNumber": "KC12",
    "lineId": "meitetsu_kowa",
    "number": 13,
    "name": "知多半田",
    "nameKana": 'ちたはんだ',
    "nameEn": 'Chita-Handa',
    "lat": 34.894151,
    "lng": 136.92589,
    "transfers": [],
    "address": '愛知県半田市広小路町150番地6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-14",
    "stationNumber": "KC13",
    "lineId": "meitetsu_kowa",
    "number": 14,
    "name": "成岩",
    "nameKana": 'ならわ',
    "nameEn": 'Narawa',
    "lat": 34.885904,
    "lng": 136.921621,
    "transfers": [],
    "address": '愛知県半田市栄町三丁目304番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "KC-15",
    "stationNumber": "KC14",
    "lineId": "meitetsu_kowa",
    "number": 15,
    "name": "青山",
    "nameKana": "あおやま",
    "nameEn": 'Aoyama',
    "lat": 34.878658,
    "lng": 136.917265,
    "transfers": [],
    "address": "愛知県半田市青山二丁目",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-16",
    "stationNumber": "KC15",
    "lineId": "meitetsu_kowa",
    "number": 16,
    "name": "上ゲ",
    "nameKana": 'あげ',
    "nameEn": 'Age',
    "lat": 34.858683,
    "lng": 136.916438,
    "transfers": [],
    "address": '愛知県知多郡武豊町字下門23-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp'],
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
    "id": "KC-17",
    "stationNumber": "KC16",
    "lineId": "meitetsu_kowa",
    "number": 17,
    "name": "知多武豊",
    "nameKana": 'ちたたけとよ',
    "nameEn": 'Chita Taketoyo',
    "lat": 34.850736,
    "lng": 136.91654,
    "transfers": [],
    "address": '愛知県知多郡武豊町字道崎43番地8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-18",
    "stationNumber": "KC17",
    "lineId": "meitetsu_kowa",
    "number": 18,
    "name": "富貴",
    "nameKana": 'ふき',
    "nameEn": 'Fuki',
    "lat": 34.828643,
    "lng": 136.916934,
    "transfers": [
      "名鉄知多新線"
    ],
    "address": '愛知県知多郡武豊町大字冨貴字外前田5-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-19",
    "stationNumber": "KC18",
    "lineId": "meitetsu_kowa",
    "number": 19,
    "name": "河和口",
    "nameKana": 'こうわぐち',
    "nameEn": 'Kōwaguchi',
    "lat": 34.797611,
    "lng": 136.918727,
    "transfers": [],
    "address": '愛知県知多郡美浜町大字布土字中平井33番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KC-20",
    "stationNumber": "KC19",
    "lineId": "meitetsu_kowa",
    "number": 20,
    "name": "河和",
    "nameKana": 'こうわ',
    "nameEn": 'Kōwa',
    "lat": 34.778039,
    "lng": 136.912092,
    "transfers": [],
    "address": '愛知県知多郡美浜町大字河和字北田面5番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp'],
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
