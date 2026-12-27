import type { Station } from '../../../types';

export const JR_HOKKAIDO_SHINKANSEN_STATIONS: Station[] = [
  {
    "id": "HKS-01",
    "lineId": "jr_hokkaido_shinkansen",
    "number": 1,
    "name": "新青森",
    "nameKana": "しんあおもり",
    "nameEn": "Shin-Aomori",
    "lat": 40.827478,
    "lng": 140.694353,
    "transfers": [
      "JR東北新幹線",
      "JR奥羽本線（秋田～青森）"
    ],
    "address": '青森県青森市大字石江字高間',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "hayabusa",
      "hayate"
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
    "id": "HKS-02",
    "lineId": "jr_hokkaido_shinkansen",
    "number": 2,
    "name": "奥津軽いまべつ",
    "nameKana": "おくつがるいまべつ",
    "nameEn": "Okutsugaru-Imabetsu",
    "lat": 41.145042,
    "lng": 140.515724,
    "transfers": [
      "JR津軽線"
    ],
    "address": '青森県東津軽郡今別町大字大川平字清川91-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "hayabusa",
      "hayate"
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
    "id": "HKS-03",
    "lineId": "jr_hokkaido_shinkansen",
    "number": 3,
    "name": "木古内",
    "nameKana": "きこない",
    "nameEn": "Kikonai",
    "lat": 41.67807,
    "lng": 140.434432,
    "transfers": [
      "道南いさりび鉄道線"
    ],
    "address": '北海道上磯郡木古内町字本町531',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "hayabusa",
      "hayate"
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
    "id": "HKS-04",
    "lineId": "jr_hokkaido_shinkansen",
    "number": 4,
    "name": "新函館北斗",
    "nameKana": "しんはこだてほくと",
    "nameEn": "Shin-Hakodate-Hokuto",
    "lat": 41.904701,
    "lng": 140.64854,
    "transfers": [
      "JR函館本線"
    ],
    "address": '北海道北斗市市渡1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "hayabusa",
      "hayate"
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
