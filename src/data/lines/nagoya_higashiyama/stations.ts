import type { Station } from '../../../types';

export const NAGOYA_HIGASHIYAMA_STATIONS: Station[] = [
  {
    "id": "NGH-01",
    "stationNumber": "H01",
    "lineId": "nagoya_higashiyama",
    "number": 1,
    "name": "高畑",
    "nameKana": 'たかばた',
    "nameEn": 'Takabata',
    "lat": 35.139056,
    "lng": 136.853386,
    "transfers": [],
    "address": '愛知県名古屋市中川区高畑2丁目151先',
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
    "id": "NGH-02",
    "stationNumber": "H02",
    "lineId": "nagoya_higashiyama",
    "number": 2,
    "name": "八田",
    "nameKana": 'はった',
    "nameEn": 'Hatta',
    "lat": 35.148621,
    "lng": 136.853201,
    "transfers": [
      "JR関西本線（名古屋～亀山）",
      "近鉄名古屋線"
    ],
    "address": '愛知県名古屋市中村区岩塚町',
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
    "id": "NGH-03",
    "stationNumber": "H03",
    "lineId": "nagoya_higashiyama",
    "number": 3,
    "name": "岩塚",
    "nameKana": 'いわつか',
    "nameEn": 'Iwatsuka',
    "lat": 35.157837,
    "lng": 136.854397,
    "transfers": [],
    "address": '愛知県名古屋市中村区岩塚町字向田37-1',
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
    "id": "NGH-04",
    "stationNumber": "H04",
    "lineId": "nagoya_higashiyama",
    "number": 4,
    "name": "中村公園",
    "nameKana": 'なかむらこうえん',
    "nameEn": 'Nakamura Kōen',
    "lat": 35.167751,
    "lng": 136.854853,
    "transfers": [],
    "address": '愛知県名古屋市中村区豊国通1丁目3',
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
    "id": "NGH-05",
    "stationNumber": "H05",
    "lineId": "nagoya_higashiyama",
    "number": 5,
    "name": "中村日赤",
    "nameKana": 'なかむらにっせき',
    "nameEn": 'Nakamura Nisseki',
    "lat": 35.172707,
    "lng": 136.862216,
    "transfers": [],
    "address": '愛知県名古屋市中村区鳥居通3丁目35',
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
    "id": "NGH-06",
    "stationNumber": "H06",
    "lineId": "nagoya_higashiyama",
    "number": 6,
    "name": "本陣",
    "nameKana": 'ほんじん',
    "nameEn": 'Honjin',
    "lat": 35.176993,
    "lng": 136.867163,
    "transfers": [],
    "address": '愛知県名古屋市中村区鳥居通2丁目36',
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
    "id": "NGH-07",
    "stationNumber": "H07",
    "lineId": "nagoya_higashiyama",
    "number": 7,
    "name": "亀島",
    "nameKana": 'かめじま',
    "nameEn": 'Kamejima',
    "lat": 35.177569,
    "lng": 136.877564,
    "transfers": [],
    "address": '愛知県名古屋市中村区亀島1丁目2-2',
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
    "id": "NGH-08",
    "stationNumber": "H08",
    "lineId": "nagoya_higashiyama",
    "number": 8,
    "name": "名古屋",
    "nameKana": 'なごや',
    "nameEn": 'Nagoya',
    "lat": 35.171113,
    "lng": 136.883974,
    "transfers": [
      "JR東海道新幹線",
      "JR東海道本線（豊橋～米原）",
      "JR中央本線（名古屋～塩尻）",
      "JR関西本線（名古屋～亀山）",
      "名古屋市営地下鉄桜通線",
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
    "id": "NGH-09",
    "stationNumber": "H09",
    "lineId": "nagoya_higashiyama",
    "number": 9,
    "name": "伏見",
    "nameKana": 'ふしみ',
    "nameEn": 'Fushimi',
    "lat": 35.169229,
    "lng": 136.897383,
    "transfers": [
      "名古屋市営地下鉄鶴舞線"
    ],
    "address": '愛知県名古屋市中区錦2丁目16-24',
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
    "id": "NGH-10",
    "stationNumber": "H10",
    "lineId": "nagoya_higashiyama",
    "number": 10,
    "name": "栄",
    "nameKana": 'さかえ',
    "nameEn": 'Sakae',
    "lat": 35.169941,
    "lng": 136.908826,
    "transfers": [
      "名古屋市営地下鉄名城線",
      "名鉄瀬戸線"
    ],
    "address": '愛知県名古屋市中区錦3丁目25',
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
    "id": "NGH-11",
    "stationNumber": "H11",
    "lineId": "nagoya_higashiyama",
    "number": 11,
    "name": "新栄町",
    "nameKana": 'しんさかえまち',
    "nameEn": 'Shinsakae-machi',
    "lat": 35.170734,
    "lng": 136.920228,
    "transfers": [],
    "address": '愛知県名古屋市東区葵1丁目19-23',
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
    "id": "NGH-12",
    "stationNumber": "H12",
    "lineId": "nagoya_higashiyama",
    "number": 12,
    "name": "千種",
    "nameKana": 'ちくさ',
    "nameEn": 'Chikusa',
    "lat": 35.170634,
    "lng": 136.929883,
    "transfers": [
      "JR中央本線（名古屋～塩尻）"
    ],
    "address": '愛知県名古屋市千種区内山三丁目',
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
    "id": "NGH-13",
    "stationNumber": "H13",
    "lineId": "nagoya_higashiyama",
    "number": 13,
    "name": "今池",
    "nameKana": 'いまいけ',
    "nameEn": 'Imaike',
    "lat": 35.16977,
    "lng": 136.938371,
    "transfers": [
      "名古屋市営地下鉄桜通線"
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
    "id": "NGH-14",
    "stationNumber": "H14",
    "lineId": "nagoya_higashiyama",
    "number": 14,
    "name": "池下",
    "nameKana": 'いけした',
    "nameEn": 'Ikeshita',
    "lat": 35.167799,
    "lng": 136.946025,
    "transfers": [],
    "address": '愛知県名古屋市千種区覚王山通7丁目11',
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
    "id": "NGH-15",
    "stationNumber": "H15",
    "lineId": "nagoya_higashiyama",
    "number": 15,
    "name": "覚王山",
    "nameKana": 'かくおうざん',
    "nameEn": 'Kakuōzan',
    "lat": 35.166574,
    "lng": 136.9529,
    "transfers": [],
    "address": '愛知県名古屋市千種区末盛通1丁目7番地先',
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
    "id": "NGH-16",
    "stationNumber": "H16",
    "lineId": "nagoya_higashiyama",
    "number": 16,
    "name": "本山",
    "nameKana": 'もとやま',
    "nameEn": 'Motoyama',
    "lat": 35.163973,
    "lng": 136.963469,
    "transfers": [
      "名古屋市営地下鉄名城線"
    ],
    "address": '愛知県名古屋市千種区末盛通5丁目13-3',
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
    "id": "NGH-17",
    "stationNumber": "H17",
    "lineId": "nagoya_higashiyama",
    "number": 17,
    "name": "東山公園",
    "nameKana": 'ひがしやまこうえん',
    "nameEn": 'Higashiyama Kōen (Higashiyama Park)',
    "lat": 35.160529,
    "lng": 136.972965,
    "transfers": [],
    "address": '愛知県名古屋市千種区東山通5丁目1',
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
    "id": "NGH-18",
    "stationNumber": "H18",
    "lineId": "nagoya_higashiyama",
    "number": 18,
    "name": "星ヶ丘",
    "nameKana": 'ほしがおか',
    "nameEn": 'Hoshigaoka',
    "lat": 35.162608,
    "lng": 136.985565,
    "transfers": [],
    "address": '愛知県名古屋市千種区星が丘元町15',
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
    "id": "NGH-19",
    "stationNumber": "H19",
    "lineId": "nagoya_higashiyama",
    "number": 19,
    "name": "一社",
    "nameKana": 'いっしゃ',
    "nameEn": 'Issha',
    "lat": 35.168287,
    "lng": 136.996034,
    "transfers": [],
    "address": '愛知県名古屋市名東区一社2-1',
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
    "id": "NGH-20",
    "stationNumber": "H20",
    "lineId": "nagoya_higashiyama",
    "number": 20,
    "name": "上社",
    "nameKana": 'かみやしろ',
    "nameEn": 'Kamiyashiro',
    "lat": 35.173776,
    "lng": 137.007065,
    "transfers": [],
    "address": '愛知県名古屋市名東区上社1丁目803',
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
    "id": "NGH-21",
    "stationNumber": "H21",
    "lineId": "nagoya_higashiyama",
    "number": 21,
    "name": "本郷",
    "nameKana": 'ほんごう',
    "nameEn": 'Hongō',
    "lat": 35.175401,
    "lng": 137.013691,
    "transfers": [],
    "address": '愛知県名古屋市名東区本郷2丁目153',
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
    "id": "NGH-22",
    "stationNumber": "H22",
    "lineId": "nagoya_higashiyama",
    "number": 22,
    "name": "藤が丘",
    "nameKana": 'ふじがおか',
    "nameEn": 'Fujigaoka',
    "lat": 35.182367,
    "lng": 137.021281,
    "transfers": [
      "リニモ"
    ],
    "address": '愛知県名古屋市名東区藤が丘163',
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
