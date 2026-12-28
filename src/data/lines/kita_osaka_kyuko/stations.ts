import type { Station } from '../../../types';

export const KITA_OSAKA_KYUKO_STATIONS: Station[] = [
  {
    "id": "KOK-01",
    "stationNumber": "M11",
    "lineId": "kita_osaka_kyuko",
    "number": 1,
    "name": "江坂",
    "nameKana": 'えさか',
    "nameEn": 'Esaka',
    "lat": 34.758864,
    "lng": 135.497162,
    "transfers": [
      "Osaka Metro御堂筋線"
    ],
    "address": '大阪府吹田市豊津町100-9',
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
    "id": "KOK-02",
    "stationNumber": "M10",
    "lineId": "kita_osaka_kyuko",
    "number": 2,
    "name": "緑地公園",
    "nameKana": 'りょくちこうえん',
    "nameEn": 'Ryokuchi-kōen',
    "lat": 34.775425,
    "lng": 135.495358,
    "transfers": [],
    "address": '大阪府豊中市東寺内町18-1',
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
    "id": "KOK-03",
    "stationNumber": "M09",
    "lineId": "kita_osaka_kyuko",
    "number": 3,
    "name": "桃山台",
    "nameKana": 'ももやまだい',
    "nameEn": 'Momoyamadai',
    "lat": 34.793105,
    "lng": 135.497261,
    "transfers": [],
    "address": '大阪府吹田市桃山台5丁目1-1',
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
    "id": "KOK-04",
    "stationNumber": "M08",
    "lineId": "kita_osaka_kyuko",
    "number": 4,
    "name": "千里中央",
    "nameKana": 'せんりちゅうおう',
    "nameEn": 'Senri-Chūō',
    "lat": 34.807484,
    "lng": 135.495068,
    "transfers": [
      "大阪モノレール本線"
    ],
    "address": '大阪府豊中市新千里東町1丁目5-4',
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
    "id": "KOK-05",
    "stationNumber": "M07",
    "lineId": "kita_osaka_kyuko",
    "number": 5,
    "name": "箕面船場阪大前",
    "nameKana": 'みのおせんばはんだいまえ',
    "nameEn": 'Minoh-semba handai-mae',
    "lat": 34.821804,
    "lng": 135.490178,
    "transfers": [],
    "address": '大阪府箕面市船場東3丁目7-35',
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
    "id": "KOK-06",
    "stationNumber": "M06",
    "lineId": "kita_osaka_kyuko",
    "number": 6,
    "name": "箕面萱野",
    "nameKana": 'みのおかやの',
    "nameEn": 'Minoh-kayano',
    "lat": 34.831373,
    "lng": 135.488996,
    "transfers": [],
    "address": '大阪府箕面市西宿1丁目14-1',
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
