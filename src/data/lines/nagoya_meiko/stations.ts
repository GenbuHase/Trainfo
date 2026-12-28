import type { Station } from '../../../types';

export const NAGOYA_MEIKO_STATIONS: Station[] = [
  {
    "id": "NGE-01",
    "stationNumber": "E01",
    "lineId": "nagoya_meiko",
    "number": 1,
    "name": "金山",
    "nameKana": 'かなやま',
    "nameEn": 'Kanayama',
    "lat": 35.143039,
    "lng": 136.900874,
    "transfers": [
      "名古屋市営地下鉄名城線",
      "JR東海道本線（豊橋～米原）",
      "JR中央本線（名古屋～塩尻）",
      "名鉄名古屋本線"
    ],
    "address": '愛知県名古屋市熱田区金山一丁目',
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
    "id": "NGE-02",
    "stationNumber": "E02",
    "lineId": "nagoya_meiko",
    "number": 2,
    "name": "日比野",
    "nameKana": 'ひびの',
    "nameEn": 'Hibino',
    "lat": 35.13245,
    "lng": 136.89292,
    "transfers": [],
    "address": '愛知県名古屋市熱田区大宝1丁目3-18',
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
    "id": "NGE-03",
    "stationNumber": "E03",
    "lineId": "nagoya_meiko",
    "number": 3,
    "name": "六番町",
    "nameKana": 'ろくばんちょう',
    "nameEn": 'Rokuban-chō',
    "lat": 35.124066,
    "lng": 136.888385,
    "transfers": [],
    "address": '愛知県名古屋市熱田区四番1丁目10-12',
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
    "id": "NGE-04",
    "stationNumber": "E04",
    "lineId": "nagoya_meiko",
    "number": 4,
    "name": "東海通",
    "nameKana": 'とうかいどおり',
    "nameEn": 'Tōkai-dōri',
    "lat": 35.113468,
    "lng": 136.886029,
    "transfers": [],
    "address": '愛知県名古屋市港区東海通3丁目177',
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
    "id": "NGE-05",
    "stationNumber": "E05",
    "lineId": "nagoya_meiko",
    "number": 5,
    "name": "港区役所",
    "nameKana": 'みなとくやくしょ',
    "nameEn": 'Minato Kuyakusho',
    "lat": 35.106508,
    "lng": 136.884823,
    "transfers": [],
    "address": '愛知県名古屋市港区港楽1丁目14-20',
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
    "id": "NGE-06",
    "stationNumber": "E06",
    "lineId": "nagoya_meiko",
    "number": 6,
    "name": "築地口",
    "nameKana": 'つきじぐち',
    "nameEn": 'Tsukiji-guchi',
    "lat": 35.100006,
    "lng": 136.883137,
    "transfers": [],
    "address": '愛知県名古屋市港区港楽3丁目4-13',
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
    "id": "NGE-07",
    "stationNumber": "E07",
    "lineId": "nagoya_meiko",
    "number": 7,
    "name": "名古屋港",
    "nameKana": 'なごやこう',
    "nameEn": 'Nagoyakō',
    "lat": 35.093163,
    "lng": 136.881886,
    "transfers": [],
    "address": '愛知県名古屋市港区入船1丁目8-23',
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
