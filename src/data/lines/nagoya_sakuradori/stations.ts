import type { Station } from '../../../types';

export const NAGOYA_SAKURADORI_STATIONS: Station[] = [
  {
    "id": "NGS-01",
    "stationNumber": "S01",
    "lineId": "nagoya_sakuradori",
    "number": 1,
    "name": "太閤通",
    "nameKana": 'たいこうどおり',
    "nameEn": 'Taiko-dori',
    "lat": 35.167598,
    "lng": 136.873236,
    "transfers": [],
    "address": '愛知県名古屋市中村区太閤通3丁目27-3',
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
    "id": "NGS-02",
    "stationNumber": "S02",
    "lineId": "nagoya_sakuradori",
    "number": 2,
    "name": "名古屋",
    "nameKana": 'なごや',
    "nameEn": 'Nagoya',
    "lat": 35.171345,
    "lng": 136.884523,
    "transfers": [
      "名古屋市営地下鉄東山線",
      "JR東海道新幹線",
      "JR東海道本線（豊橋～米原）",
      "JR中央本線（名古屋～塩尻）",
      "JR関西本線（名古屋～亀山）",
      "あおなみ線",
      "名鉄名古屋本線",
      "近鉄名古屋線"
    ],
    "address": '愛知県名古屋市中村区名駅一丁目',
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
    "id": "NGS-03",
    "stationNumber": "S03",
    "lineId": "nagoya_sakuradori",
    "number": 3,
    "name": "国際センター",
    "nameKana": 'こくさいせんたー',
    "nameEn": 'Kokusai Center (International Center)',
    "lat": 35.172167,
    "lng": 136.889563,
    "transfers": [],
    "address": '愛知県名古屋市中村区名駅4-13',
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
    "id": "NGS-04",
    "stationNumber": "S04",
    "lineId": "nagoya_sakuradori",
    "number": 4,
    "name": "丸の内",
    "nameKana": 'まるのうち',
    "nameEn": 'Marunouchi',
    "lat": 35.172954,
    "lng": 136.897078,
    "transfers": [
      "名古屋市営地下鉄鶴舞線"
    ],
    "address": '愛知県名古屋市中区丸の内2丁目16-1',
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
    "id": "NGS-05",
    "stationNumber": "S05",
    "lineId": "nagoya_sakuradori",
    "number": 5,
    "name": "久屋大通",
    "nameKana": 'ひさやおおどおり',
    "nameEn": 'Hisaya-odori',
    "lat": 35.173794,
    "lng": 136.907916,
    "transfers": [
      "名古屋市営地下鉄名城線"
    ],
    "address": '愛知県名古屋市中区錦3丁目48',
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
    "id": "NGS-06",
    "stationNumber": "S06",
    "lineId": "nagoya_sakuradori",
    "number": 6,
    "name": "高岳",
    "nameKana": 'たかおか',
    "nameEn": 'Takaoka',
    "lat": 35.174142,
    "lng": 136.916886,
    "transfers": [],
    "address": '愛知県名古屋市東区東桜2丁目1',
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
    "id": "NGS-07",
    "stationNumber": "S07",
    "lineId": "nagoya_sakuradori",
    "number": 7,
    "name": "車道",
    "nameKana": 'くるまみち',
    "nameEn": 'Kurumamichi',
    "lat": 35.173561,
    "lng": 136.928838,
    "transfers": [],
    "address": '愛知県名古屋市東区葵3丁目',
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
    "id": "NGS-08",
    "stationNumber": "S08",
    "lineId": "nagoya_sakuradori",
    "number": 8,
    "name": "今池",
    "nameKana": 'いまいけ',
    "nameEn": 'Imaike',
    "lat": 35.169951,
    "lng": 136.937176,
    "transfers": [
      "名古屋市営地下鉄東山線"
    ],
    "address": '愛知県名古屋市千種区今池5-1',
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
    "id": "NGS-09",
    "stationNumber": "S09",
    "lineId": "nagoya_sakuradori",
    "number": 9,
    "name": "吹上",
    "nameKana": 'ふきあげ',
    "nameEn": 'Fukiage',
    "lat": 35.159283,
    "lng": 136.935317,
    "transfers": [],
    "address": '愛知県名古屋市千種区千種通7丁目24-2',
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
    "id": "NGS-10",
    "stationNumber": "S10",
    "lineId": "nagoya_sakuradori",
    "number": 10,
    "name": "御器所",
    "nameKana": 'ごきそ',
    "nameEn": 'Gokiso',
    "lat": 35.149433,
    "lng": 136.933658,
    "transfers": [
      "名古屋市営地下鉄鶴舞線"
    ],
    "address": '愛知県名古屋市昭和区阿由知通3丁目23-1',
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
    "id": "NGS-11",
    "stationNumber": "S11",
    "lineId": "nagoya_sakuradori",
    "number": 11,
    "name": "桜山",
    "nameKana": 'さくらやま',
    "nameEn": 'Sakurayama',
    "lat": 35.140407,
    "lng": 136.933298,
    "transfers": [],
    "address": '愛知県名古屋市瑞穂区桜見町1丁目',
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
    "id": "NGS-12",
    "stationNumber": "S12",
    "lineId": "nagoya_sakuradori",
    "number": 12,
    "name": "瑞穂区役所",
    "nameKana": 'みずほくやくしょ',
    "nameEn": 'Mizuho Kuyakusho',
    "lat": 35.132423,
    "lng": 136.934412,
    "transfers": [],
    "address": '愛知県名古屋市瑞穂区瑞穂通2丁目',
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
    "id": "NGS-13",
    "stationNumber": "S13",
    "lineId": "nagoya_sakuradori",
    "number": 13,
    "name": "瑞穂運動場西",
    "nameKana": 'みずほうんどうじょうにし',
    "nameEn": 'Mizuho Undōjō Nishi',
    "lat": 35.124661,
    "lng": 136.935517,
    "transfers": [],
    "address": '愛知県名古屋市瑞穂区瑞穂通5丁目',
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
    "id": "NGS-14",
    "stationNumber": "S14",
    "lineId": "nagoya_sakuradori",
    "number": 14,
    "name": "新瑞橋",
    "nameKana": 'あらたまばし',
    "nameEn": 'Aratama-bashi',
    "lat": 35.117353,
    "lng": 136.936674,
    "transfers": [
      "名古屋市営地下鉄名城線"
    ],
    "address": '愛知県名古屋市瑞穂区洲山町2丁目23',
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
    "id": "NGS-15",
    "stationNumber": "S15",
    "lineId": "nagoya_sakuradori",
    "number": 15,
    "name": "桜本町",
    "nameKana": 'さくらほんまち',
    "nameEn": 'Sakura-hommachi',
    "lat": 35.108896,
    "lng": 136.936714,
    "transfers": [],
    "address": '愛知県名古屋市南区桜台1丁目101',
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
    "id": "NGS-16",
    "stationNumber": "S16",
    "lineId": "nagoya_sakuradori",
    "number": 16,
    "name": "鶴里",
    "nameKana": 'つるさと',
    "nameEn": 'Tsurusato',
    "lat": 35.105563,
    "lng": 136.944367,
    "transfers": [],
    "address": '愛知県名古屋市南区鯛取通3丁目18',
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
    "id": "NGS-17",
    "stationNumber": "S17",
    "lineId": "nagoya_sakuradori",
    "number": 17,
    "name": "野並",
    "nameKana": 'のなみ',
    "nameEn": 'Nonami',
    "lat": 35.102376,
    "lng": 136.955366,
    "transfers": [],
    "address": '愛知県名古屋市天白区古川町200',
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
    "id": "NGS-18",
    "stationNumber": "S18",
    "lineId": "nagoya_sakuradori",
    "number": 18,
    "name": "鳴子北",
    "nameKana": 'なるこきた',
    "nameEn": 'Naruko Kita',
    "lat": 35.102598,
    "lng": 136.965558,
    "transfers": [],
    "address": '愛知県名古屋市天白区相川1丁目',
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
    "id": "NGS-19",
    "stationNumber": "S19",
    "lineId": "nagoya_sakuradori",
    "number": 19,
    "name": "相生山",
    "nameKana": 'あいおいやま',
    "nameEn": 'Aioiyama',
    "lat": 35.102436,
    "lng": 136.976944,
    "transfers": [],
    "address": '愛知県名古屋市緑区相川3丁目',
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
    "id": "NGS-20",
    "stationNumber": "S20",
    "lineId": "nagoya_sakuradori",
    "number": 20,
    "name": "神沢",
    "nameKana": 'かみさわ',
    "nameEn": 'Kamisawa',
    "lat": 35.098466,
    "lng": 136.989519,
    "transfers": [],
    "address": '愛知県名古屋市緑区神沢1丁目',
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
    "id": "NGS-21",
    "stationNumber": "S21",
    "lineId": "nagoya_sakuradori",
    "number": 21,
    "name": "徳重",
    "nameKana": 'とくしげ',
    "nameEn": 'Tokushige',
    "lat": 35.094839,
    "lng": 136.997778,
    "transfers": [],
    "address": '愛知県名古屋市緑区乗鞍2丁目',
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
