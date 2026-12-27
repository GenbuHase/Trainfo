import type { Station } from '../../../types';

export const KINTETSU_NAMBA_STATIONS: Station[] = [
  {
    "id": "KNA-01",
    "stationNumber": "A01",
    "lineId": "kintetsu_namba",
    "number": 1,
    "name": "大阪難波",
    "nameKana": 'おおさかなんば',
    "nameEn": 'Ōsaka Namba',
    "lat": 34.667169,
    "lng": 135.497773,
    "transfers": [
      "阪神なんば線",
      "Osaka Metro御堂筋線",
      "Osaka Metro四つ橋線",
      "Osaka Metro千日前線",
      "南海本線",
      "南海高野線",
      "JR大和路線"
    ],
    "address": '大阪府大阪市中央区難波4丁目1-17',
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
  },
  {
    "id": "KNA-02",
    "stationNumber": "A02",
    "lineId": "kintetsu_namba",
    "number": 2,
    "name": "近鉄日本橋",
    "nameKana": 'きんてつにっぽんばし',
    "nameEn": 'Kintetsu-Nippombashi',
    "lat": 34.666888,
    "lng": 135.5057,
    "transfers": [
      "Osaka Metro堺筋線",
      "Osaka Metro千日前線"
    ],
    "address": '大阪府大阪市中央区日本橋1丁目5-12',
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
    "id": "KNA-03",
    "stationNumber": "A03",
    "lineId": "kintetsu_namba",
    "number": 3,
    "name": "大阪上本町",
    "nameKana": 'おおさかうえほんまち',
    "nameEn": 'Ōsaka Uehommachi',
    "lat": 34.665565,
    "lng": 135.520288,
    "transfers": [
      "近鉄大阪線",
      "Osaka Metro谷町線",
      "Osaka Metro千日前線"
    ],
    "address": '大阪府大阪市天王寺区上本町6丁目1-55',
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
