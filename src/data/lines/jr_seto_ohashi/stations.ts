import type { Station } from '../../../types';

export const JR_SETO_OHASHI_STATIONS: Station[] = [
  {
    "id": "JRM-01",
    "lineId": "jr_seto_ohashi",
    "number": 1,
    "name": "茶屋町",
    "nameKana": "ちゃやまち",
    "nameEn": 'Chayamachi',
    "lat": 34.577102,
    "lng": 133.825816,
    "transfers": [
      "JR宇野線"
    ],
    "address": "岡山県倉敷市茶屋町",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "JRM-02",
    "lineId": "jr_seto_ohashi",
    "number": 2,
    "name": "植松",
    "nameKana": 'うえまつ',
    "nameEn": 'Uematsu',
    "lat": 34.551332,
    "lng": 133.827944,
    "transfers": [],
    "address": '岡山県岡山市南区植松565',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "JRM-03",
    "lineId": "jr_seto_ohashi",
    "number": 3,
    "name": "木見",
    "nameKana": 'きみ',
    "nameEn": 'Kimi',
    "lat": 34.527698,
    "lng": 133.823709,
    "transfers": [],
    "address": '岡山県倉敷市木見469',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "JRM-04",
    "lineId": "jr_seto_ohashi",
    "number": 4,
    "name": "上の町",
    "nameKana": 'かみのちょう',
    "nameEn": 'Kaminochō',
    "lat": 34.490662,
    "lng": 133.815184,
    "transfers": [],
    "address": '岡山県倉敷市児島上の町2丁目6-60-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'rapid'],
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
    "id": "JRM-05",
    "lineId": "jr_seto_ohashi",
    "number": 5,
    "name": "児島",
    "nameKana": 'こじま',
    "nameEn": 'Kojima',
    "lat": 34.462637,
    "lng": 133.807682,
    "transfers": [],
    "address": '岡山県倉敷市児島駅前1丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid",
      "limited_exp"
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
    "id": "JRM-06",
    "lineId": "jr_seto_ohashi",
    "number": 6,
    "name": "宇多津",
    "nameKana": 'うたづ',
    "nameEn": 'Utazu',
    "lat": 34.306488,
    "lng": 133.81389,
    "transfers": [],
    "address": '香川県綾歌郡宇多津町浜五番丁49',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['limited_exp'],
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
    "id": "JRM-07",
    "lineId": "jr_seto_ohashi",
    "number": 7,
    "name": "坂出",
    "nameKana": 'さかいで',
    "nameEn": 'Sakaide',
    "lat": 34.313228,
    "lng": 133.856402,
    "transfers": [],
    "address": '香川県坂出市元町1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['rapid', 'limited_exp'],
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
    "id": "JRM-08",
    "lineId": "jr_seto_ohashi",
    "number": 8,
    "name": "高松",
    "nameKana": 'たかまつ',
    "nameEn": 'Takamatsu',
    "lat": 34.35067,
    "lng": 134.046041,
    "transfers": [],
    "address": '香川県高松市浜ノ町1-20',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['rapid', 'limited_exp'],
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
