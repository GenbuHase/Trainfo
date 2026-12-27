import type { Station } from '../../../types';

export const MEITETSU_SETO_STATIONS: Station[] = [
  {
    "id": "ST-01",
    "stationNumber": "ST01",
    "lineId": "meitetsu_seto",
    "number": 1,
    "name": "栄町",
    "nameKana": 'さかえまち',
    "nameEn": 'Sakaemachi',
    "lat": 35.170627,
    "lng": 136.908802,
    "transfers": [
      "名古屋市営地下鉄東山線",
      "名古屋市営地下鉄名城線"
    ],
    "address": '愛知県名古屋市東区東桜一丁目12番先',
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
    "id": "ST-02",
    "stationNumber": "ST02",
    "lineId": "meitetsu_seto",
    "number": 2,
    "name": "東大手",
    "nameKana": 'ひがしおおて',
    "nameEn": 'Higashiōte',
    "lat": 35.183503,
    "lng": 136.908446,
    "transfers": [],
    "address": '愛知県名古屋市東区三の丸四丁目3番2号',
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
    "id": "ST-03",
    "stationNumber": "ST03",
    "lineId": "meitetsu_seto",
    "number": 3,
    "name": "清水",
    "nameKana": 'しみず',
    "nameEn": 'Shimizu',
    "lat": 35.187187,
    "lng": 136.913734,
    "transfers": [],
    "address": '愛知県名古屋市北区清水二丁目5番1号',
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
    "id": "ST-04",
    "stationNumber": "ST04",
    "lineId": "meitetsu_seto",
    "number": 4,
    "name": "尼ヶ坂",
    "nameKana": 'あまがさか',
    "nameEn": 'Amagasaka',
    "lat": 35.187942,
    "lng": 136.919166,
    "transfers": [],
    "address": '愛知県名古屋市北区大杉1丁目20番2号',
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
    "id": "ST-05",
    "stationNumber": "ST05",
    "lineId": "meitetsu_seto",
    "number": 5,
    "name": "森下",
    "nameKana": 'もりした',
    "nameEn": 'Morishita',
    "lat": 35.188323,
    "lng": 136.929286,
    "transfers": [],
    "address": '愛知県名古屋市東区徳川二丁目25番4号',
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
    "id": "ST-06",
    "stationNumber": "ST06",
    "lineId": "meitetsu_seto",
    "number": 6,
    "name": "大曽根",
    "nameKana": 'おおぞね',
    "nameEn": 'Ozone',
    "lat": 35.189923,
    "lng": 136.936437,
    "transfers": [
      "JR中央本線（名古屋～塩尻）",
      "名古屋市営地下鉄名城線",
      "ゆとりーとライン"
    ],
    "address": '愛知県名古屋市東区矢田南五丁目',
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
    "id": "ST-07",
    "stationNumber": "ST07",
    "lineId": "meitetsu_seto",
    "number": 7,
    "name": "矢田",
    "nameKana": 'やだ',
    "nameEn": 'Yada',
    "lat": 35.193806,
    "lng": 136.947591,
    "transfers": [],
    "address": '愛知県名古屋市東区大幸一丁目10番',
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
    "id": "ST-08",
    "stationNumber": "ST08",
    "lineId": "meitetsu_seto",
    "number": 8,
    "name": "守山自衛隊前",
    "nameKana": 'もりやまじえいたいまえ',
    "nameEn": 'Moriyama-Jieitai-Mae',
    "lat": 35.196284,
    "lng": 136.957659,
    "transfers": [],
    "address": '愛知県名古屋市守山区廿軒家5-7',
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
    "id": "ST-09",
    "stationNumber": "ST09",
    "lineId": "meitetsu_seto",
    "number": 9,
    "name": "瓢箪山",
    "nameKana": 'ひょうたんやま',
    "nameEn": 'Hyōtan-yama',
    "lat": 35.197285,
    "lng": 136.964785,
    "transfers": [],
    "address": '愛知県名古屋市守山区長栄15番17号',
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
    "id": "ST-10",
    "stationNumber": "ST10",
    "lineId": "meitetsu_seto",
    "number": 10,
    "name": "小幡",
    "nameKana": 'おばた',
    "nameEn": 'Obata',
    "lat": 35.200128,
    "lng": 136.975413,
    "transfers": [],
    "address": '愛知県名古屋市守山区小幡南1丁目21-21',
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
    "id": "ST-11",
    "stationNumber": "ST11",
    "lineId": "meitetsu_seto",
    "number": 11,
    "name": "喜多山",
    "nameKana": 'きたやま',
    "nameEn": 'Kitayama',
    "lat": 35.205338,
    "lng": 136.988653,
    "transfers": [],
    "address": '愛知県名古屋市守山区喜多山2丁目1-7',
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
    "id": "ST-12",
    "stationNumber": "ST12",
    "lineId": "meitetsu_seto",
    "number": 12,
    "name": "大森・金城学院前",
    "nameKana": 'おおもりきんじょうがくいんまえ',
    "nameEn": 'Ōmori-Kinjōgakuin-mae',
    "lat": 35.206993,
    "lng": 136.99651,
    "transfers": [],
    "address": '愛知県名古屋市守山区大森3丁目301',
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
    "id": "ST-13",
    "stationNumber": "ST13",
    "lineId": "meitetsu_seto",
    "number": 13,
    "name": "印場",
    "nameKana": 'いんば',
    "nameEn": 'Inba',
    "lat": 35.211092,
    "lng": 137.011281,
    "transfers": [],
    "address": '愛知県尾張旭市印場元町北山4409番地3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "ST-14",
    "stationNumber": "ST14",
    "lineId": "meitetsu_seto",
    "number": 14,
    "name": "旭前",
    "nameKana": 'あさひまえ',
    "nameEn": 'Asahi-mae',
    "lat": 35.214359,
    "lng": 137.019986,
    "transfers": [],
    "address": '愛知県尾張旭市旭前町5丁目4-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp'],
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
    "id": "ST-15",
    "stationNumber": "ST15",
    "lineId": "meitetsu_seto",
    "number": 15,
    "name": "尾張旭",
    "nameKana": 'おわりあさひ',
    "nameEn": 'Owari Asahi',
    "lat": 35.216811,
    "lng": 137.036158,
    "transfers": [],
    "address": '愛知県尾張旭市東大道町原田2591番地3',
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
    "id": "ST-16",
    "stationNumber": "ST16",
    "lineId": "meitetsu_seto",
    "number": 16,
    "name": "三郷",
    "nameKana": 'さんごう',
    "nameEn": 'Sangō',
    "lat": 35.216335,
    "lng": 137.052538,
    "transfers": [],
    "address": '愛知県尾張旭市三郷町栄92番地1',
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
    "id": "ST-17",
    "stationNumber": "ST17",
    "lineId": "meitetsu_seto",
    "number": 17,
    "name": "水野",
    "nameKana": 'みずの',
    "nameEn": 'Mizuno',
    "lat": 35.224365,
    "lng": 137.069704,
    "transfers": [],
    "address": '愛知県瀬戸市效範町2丁目75',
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
    "id": "ST-18",
    "stationNumber": "ST18",
    "lineId": "meitetsu_seto",
    "number": 18,
    "name": "新瀬戸",
    "nameKana": 'しんせと',
    "nameEn": 'Shin-Seto',
    "lat": 35.225629,
    "lng": 137.077813,
    "transfers": [
      "愛知環状鉄道線"
    ],
    "address": '愛知県瀬戸市東横山町62',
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
    "id": "ST-19",
    "stationNumber": "ST19",
    "lineId": "meitetsu_seto",
    "number": 19,
    "name": "瀬戸市役所前",
    "nameKana": 'せとしやくしょまえ',
    "nameEn": 'Seto-Shiyakusho-mae',
    "lat": 35.225076,
    "lng": 137.084489,
    "transfers": [],
    "address": '愛知県瀬戸市西追分町2番地',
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
    "id": "ST-20",
    "stationNumber": "ST20",
    "lineId": "meitetsu_seto",
    "number": 20,
    "name": "尾張瀬戸",
    "nameKana": 'おわりせと',
    "nameEn": 'Owari Seto',
    "lat": 35.224895,
    "lng": 137.096889,
    "transfers": [],
    "address": '愛知県瀬戸市山脇町12-1',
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
  }
];
