import type { Station } from '../../../types';

export const KINTETSU_IKOMA_CABLE_STATIONS: Station[] = [
  {
    "id": "KSY-01",
    "stationNumber": "Y17",
    "lineId": "kintetsu_ikoma_cable",
    "number": 1,
    "name": "鳥居前",
    "nameKana": 'とりいまえ',
    "nameEn": 'Toriimae',
    "lat": 34.692305,
    "lng": 135.696183,
    "transfers": [
      "近鉄奈良線",
      "近鉄生駒線",
      "近鉄けいはんな線"
    ],
    "address": '奈良県生駒市元町1丁目10-1',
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
    "id": "KSY-02",
    "stationNumber": "Y18",
    "lineId": "kintetsu_ikoma_cable",
    "number": 2,
    "name": "宝山寺",
    "nameKana": 'ほうざんじ',
    "nameEn": 'Hōzanji',
    "lat": 34.686103,
    "lng": 135.689214,
    "transfers": [],
    "address": '奈良県生駒市門前町10-1',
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
    "id": "KSY-03",
    "stationNumber": "Y19",
    "lineId": "kintetsu_ikoma_cable",
    "number": 3,
    "name": "梅屋敷",
    "nameKana": 'うめやしき',
    "nameEn": 'Umeyashiki',
    "lat": 34.683348,
    "lng": 135.687045,
    "transfers": [],
    "address": '奈良県生駒市門前町18-1',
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
    "id": "KSY-04",
    "stationNumber": "Y20",
    "lineId": "kintetsu_ikoma_cable",
    "number": 4,
    "name": "霞ヶ丘",
    "nameKana": 'かすみがおか',
    "nameEn": 'Kasumigaoka',
    "lat": 34.681294,
    "lng": 135.683575,
    "transfers": [],
    "address": '奈良県生駒市菜畑町2312-45',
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
    "id": "KSY-05",
    "stationNumber": "Y21",
    "lineId": "kintetsu_ikoma_cable",
    "number": 5,
    "name": "生駒山上",
    "nameKana": 'いこまさんじょう',
    "nameEn": 'Ikoma-Sanjō',
    "lat": 34.679452,
    "lng": 135.680478,
    "transfers": [],
    "address": '奈良県生駒市菜畑町2312-51',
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
