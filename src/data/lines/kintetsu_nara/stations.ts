import type { Station } from '../../../types';

export const KINTETSU_NARA_STATIONS: Station[] = [
  {
    "id": "KNR-01",
    "stationNumber": "A06",
    "lineId": "kintetsu_nara",
    "number": 1,
    "name": "布施",
    "nameKana": 'ふせ',
    "nameEn": 'Fuse',
    "lat": 34.664225,
    "lng": 135.563588,
    "transfers": [
      "近鉄大阪線"
    ],
    "address": '大阪府東大阪市長堂1丁目1-18',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'express'],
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
    "id": "KNR-02",
    "stationNumber": "A07",
    "lineId": "kintetsu_nara",
    "number": 2,
    "name": "河内永和",
    "nameKana": 'かわちえいわ',
    "nameEn": 'Kawachi-Eiwa',
    "lat": 34.664311,
    "lng": 135.573206,
    "transfers": [
      "JRおおさか東線"
    ],
    "address": '大阪府東大阪市高井田元町1丁目1-5',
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
    "id": "KNR-03",
    "stationNumber": "A08",
    "lineId": "kintetsu_nara",
    "number": 3,
    "name": "河内小阪",
    "nameKana": 'かわちこさか',
    "nameEn": 'Kawachi Kosaka',
    "lat": 34.664036,
    "lng": 135.581193,
    "transfers": [],
    "address": '大阪府東大阪市小阪1丁目8-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KNR-04",
    "stationNumber": "A09",
    "lineId": "kintetsu_nara",
    "number": 4,
    "name": "八戸ノ里",
    "nameKana": 'やえのさと',
    "nameEn": 'Yaenosato',
    "lat": 34.663762,
    "lng": 135.589423,
    "transfers": [],
    "address": '大阪府東大阪市小阪３丁目1-1',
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
    "id": "KNR-05",
    "stationNumber": "A10",
    "lineId": "kintetsu_nara",
    "number": 5,
    "name": "若江岩田",
    "nameKana": 'わかえいわた',
    "nameEn": 'Wakae-Iwata',
    "lat": 34.66319,
    "lng": 135.608114,
    "transfers": [],
    "address": '大阪府東大阪市岩田町4丁目4-21',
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
    "id": "KNR-06",
    "stationNumber": "A11",
    "lineId": "kintetsu_nara",
    "number": 6,
    "name": "河内花園",
    "nameKana": 'かわちはなぞの',
    "nameEn": 'Kawachi-Hanazono',
    "lat": 34.662821,
    "lng": 135.617992,
    "transfers": [],
    "address": '大阪府東大阪市吉田1丁目13-13',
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
    "id": "KNR-07",
    "stationNumber": "A12",
    "lineId": "kintetsu_nara",
    "number": 7,
    "name": "東花園",
    "nameKana": 'ひがしはなぞの',
    "nameEn": 'Higashi-Hanazono',
    "lat": 34.662532,
    "lng": 135.626522,
    "transfers": [],
    "address": '大阪府東大阪市吉田6丁目9-18',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KNR-08",
    "stationNumber": "A13",
    "lineId": "kintetsu_nara",
    "number": 8,
    "name": "瓢箪山",
    "nameKana": 'ひょうたんやま',
    "nameEn": 'Hyōtan-yama',
    "lat": 34.662039,
    "lng": 135.640004,
    "transfers": [],
    "address": '大阪府東大阪市昭和町4-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp'],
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
    "id": "KNR-09",
    "stationNumber": "A14",
    "lineId": "kintetsu_nara",
    "number": 9,
    "name": "枚岡",
    "nameKana": 'ひらおか',
    "nameEn": 'Hiraoka',
    "lat": 34.669809,
    "lng": 135.648153,
    "transfers": [],
    "address": '大阪府東大阪市出雲井町2-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp'],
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
    "id": "KNR-10",
    "stationNumber": "A15",
    "lineId": "kintetsu_nara",
    "number": 10,
    "name": "額田",
    "nameKana": 'ぬかた',
    "nameEn": 'Nukata',
    "lat": 34.675349,
    "lng": 135.651142,
    "transfers": [],
    "address": '大阪府東大阪市山手町2-10',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp'],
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
    "id": "KNR-11",
    "stationNumber": "A16",
    "lineId": "kintetsu_nara",
    "number": 11,
    "name": "石切",
    "nameKana": 'いしきり',
    "nameEn": 'Ishikiri',
    "lat": 34.685235,
    "lng": 135.655427,
    "transfers": [],
    "address": '大阪府東大阪市上石切町2丁目1-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'express'],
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
    "id": "KNR-12",
    "stationNumber": "A17",
    "lineId": "kintetsu_nara",
    "number": 12,
    "name": "生駒",
    "nameKana": 'いこま',
    "nameEn": 'Ikoma',
    "lat": 34.693238,
    "lng": 135.698086,
    "transfers": [
      "近鉄生駒線",
      "近鉄けいはんな線",
      "生駒ケーブル"
    ],
    "address": '奈良県生駒市元町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KNR-13",
    "stationNumber": "A18",
    "lineId": "kintetsu_nara",
    "number": 13,
    "name": "東生駒",
    "nameKana": 'ひがしいこま',
    "nameEn": 'Higashi-Ikoma',
    "lat": 34.692258,
    "lng": 135.709907,
    "transfers": [],
    "address": '奈良県生駒市東生駒1丁目1の6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KNR-14",
    "stationNumber": "A19",
    "lineId": "kintetsu_nara",
    "number": 14,
    "name": "富雄",
    "nameKana": 'とみお',
    "nameEn": 'Tomio',
    "lat": 34.694296,
    "lng": 135.734713,
    "transfers": [],
    "address": '奈良県奈良市富雄元町2丁目3-35',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KNR-15",
    "stationNumber": "A20",
    "lineId": "kintetsu_nara",
    "number": 15,
    "name": "学園前",
    "nameKana": 'がくえんまえ',
    "nameEn": 'Gakuemmae',
    "lat": 34.697144,
    "lng": 135.750869,
    "transfers": [],
    "address": '奈良県奈良市学園南3丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KNR-16",
    "stationNumber": "A21",
    "lineId": "kintetsu_nara",
    "number": 16,
    "name": "菖蒲池",
    "nameKana": 'あやめいけ',
    "nameEn": 'Ayameike',
    "lat": 34.697953,
    "lng": 135.76122,
    "transfers": [],
    "address": '奈良県奈良市あやめ池南2丁目2-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp'],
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
    "id": "KNR-17",
    "stationNumber": "A26",
    "lineId": "kintetsu_nara",
    "number": 17,
    "name": "大和西大寺",
    "nameKana": 'やまとさいだいじ',
    "nameEn": 'Yamato-Saidaiji',
    "lat": 34.693843,
    "lng": 135.782722,
    "transfers": [
      "近鉄京都線",
      "近鉄橿原線"
    ],
    "address": '奈良県奈良市西大寺国見町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "KNR-18",
    "stationNumber": "A27",
    "lineId": "kintetsu_nara",
    "number": 18,
    "name": "新大宮",
    "nameKana": 'しんおおみや',
    "nameEn": 'Shinomiya',
    "lat": 34.685363,
    "lng": 135.811495,
    "transfers": [],
    "address": '奈良県奈良市芝辻町４丁目15-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "KNR-19",
    "stationNumber": "A28",
    "lineId": "kintetsu_nara",
    "number": 19,
    "name": "近鉄奈良",
    "nameKana": 'きんてつなら',
    "nameEn": 'Kintetsu Nara',
    "lat": 34.684119,
    "lng": 135.828548,
    "transfers": [],
    "address": '奈良県奈良市東向中町29',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'section_semi_exp', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
