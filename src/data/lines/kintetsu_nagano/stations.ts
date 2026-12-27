import type { Station } from '../../../types';

export const KINTETSU_NAGANO_STATIONS: Station[] = [
  {
    "id": "KON-01",
    "stationNumber": "O16",
    "lineId": "kintetsu_nagano",
    "number": 1,
    "name": "古市",
    "nameKana": 'ふるいち',
    "nameEn": 'Furuichi',
    "lat": 34.554225,
    "lng": 135.609162,
    "transfers": [
      "近鉄南大阪線"
    ],
    "address": '大阪府羽曳野市古市1丁目1-22',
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
      "ticketOffice": true
    }
  },
  {
    "id": "KON-02",
    "stationNumber": "O17",
    "lineId": "kintetsu_nagano",
    "number": 2,
    "name": "喜志",
    "nameKana": 'きし',
    "nameEn": 'Kishi',
    "lat": 34.522907,
    "lng": 135.607327,
    "transfers": [],
    "address": '大阪府富田林市喜志町3丁目4-32',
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
    "id": "KON-03",
    "stationNumber": "O18",
    "lineId": "kintetsu_nagano",
    "number": 3,
    "name": "富田林",
    "nameKana": 'とんだばやし',
    "nameEn": 'Tondabayashi',
    "lat": 34.504556,
    "lng": 135.601041,
    "transfers": [],
    "address": '大阪府富田林市本町18-17',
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
    "id": "KON-04",
    "stationNumber": "O19",
    "lineId": "kintetsu_nagano",
    "number": 4,
    "name": "富田林西口",
    "nameKana": 'とんだばやしにしぐち',
    "nameEn": 'Tondabayashi-Nishiguchi',
    "lat": 34.500833,
    "lng": 135.596665,
    "transfers": [],
    "address": '大阪府富田林市寿町1丁目1-34',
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
    "id": "KON-05",
    "stationNumber": "O20",
    "lineId": "kintetsu_nagano",
    "number": 5,
    "name": "川西",
    "nameKana": 'かわにし',
    "nameEn": 'Kawanishi',
    "lat": 34.492187,
    "lng": 135.590846,
    "transfers": [],
    "address": '大阪府富田林市甲田3丁目2-29',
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
    "id": "KON-06",
    "stationNumber": "O21",
    "lineId": "kintetsu_nagano",
    "number": 6,
    "name": "滝谷不動",
    "nameKana": 'たきだにふどう',
    "nameEn": 'Takidanifudō',
    "lat": 34.480984,
    "lng": 135.586517,
    "transfers": [],
    "address": '大阪府富田林市錦織東2丁目15-1',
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
    "id": "KON-07",
    "stationNumber": "O22",
    "lineId": "kintetsu_nagano",
    "number": 7,
    "name": "汐ノ宮",
    "nameKana": 'しおのみや',
    "nameEn": 'Sionomiya',
    "lat": 34.466833,
    "lng": 135.579189,
    "transfers": [],
    "address": '大阪府河内長野市汐の宮町1-3',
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
    "id": "KON-08",
    "stationNumber": "O23",
    "lineId": "kintetsu_nagano",
    "number": 8,
    "name": "河内長野",
    "nameKana": 'かわちながの',
    "nameEn": 'Kawachinagano',
    "lat": 34.451304,
    "lng": 135.573329,
    "transfers": [
      "南海高野線"
    ],
    "address": '大阪府河内長野市本町29-1',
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
