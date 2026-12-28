import type { Station } from '../../../types';

export const NOSEDEN_NISSEI_STATIONS: Station[] = [
  {
    "id": "NSN-01",
    "stationNumber": "NS10",
    "lineId": "noseden_nissei",
    "number": 1,
    "name": "山下",
    "nameKana": 'やました',
    "nameEn": 'Yamashita',
    "lat": 34.893321,
    "lng": 135.412505,
    "transfers": [
      "能勢電鉄妙見線"
    ],
    "address": '兵庫県川西市見野1丁目19-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
    "id": "NSN-02",
    "stationNumber": "NS21",
    "lineId": "noseden_nissei",
    "number": 2,
    "name": "日生中央",
    "nameKana": 'にっせいちゅうおう',
    "nameEn": 'Nissei-chuo',
    "lat": 34.906531,
    "lng": 135.393041,
    "transfers": [],
    "address": '兵庫県川辺郡猪名川町松尾台1丁目2-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'limited_exp'],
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
