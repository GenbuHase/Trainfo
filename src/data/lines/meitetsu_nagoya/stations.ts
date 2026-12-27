import type { Station } from '../../../types';

export const MEITETSU_NAGOYA_STATIONS: Station[] = [
  {
    "id": "NH-01",
    "stationNumber": "NH01",
    "lineId": "meitetsu_nagoya",
    "number": 1,
    "name": "豊橋",
    "nameKana": 'とよはし',
    "nameEn": 'Toyohashi',
    "lat": 34.763268,
    "lng": 137.382164,
    "transfers": [
      "JR東海道新幹線",
      "JR東海道本線（熱海～豊橋）",
      "JR東海道本線（豊橋～米原）",
      "JR飯田線",
      "豊橋鉄道渥美線",
      "豊橋鉄道東田本線"
    ],
    "address": '愛知県豊橋市花田町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-02",
    "stationNumber": "NH02",
    "lineId": "meitetsu_nagoya",
    "number": 2,
    "name": "伊奈",
    "nameKana": 'いな',
    "nameEn": 'Ina',
    "lat": 34.802469,
    "lng": 137.355057,
    "transfers": [],
    "address": '愛知県豊川市伊奈町南山新田292番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-03",
    "stationNumber": "NH03",
    "lineId": "meitetsu_nagoya",
    "number": 3,
    "name": "小田渕",
    "nameKana": 'おだぶち',
    "nameEn": 'Odabuchi',
    "lat": 34.814569,
    "lng": 137.345708,
    "transfers": [],
    "address": '愛知県豊川市小田渕町卯足43番地4',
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
    "id": "NH-04",
    "stationNumber": "NH04",
    "lineId": "meitetsu_nagoya",
    "number": 4,
    "name": "国府",
    "nameKana": 'こう',
    "nameEn": 'Kō',
    "lat": 34.83761,
    "lng": 137.328054,
    "transfers": [
      "名鉄豊川線"
    ],
    "address": '愛知県豊川市久保町葉善寺35',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-05",
    "stationNumber": "NH05",
    "lineId": "meitetsu_nagoya",
    "number": 5,
    "name": "御油",
    "nameKana": 'ごゆ',
    "nameEn": 'Goyu',
    "lat": 34.845708,
    "lng": 137.32179,
    "transfers": [],
    "address": '愛知県豊川市御油町西井領2-4',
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
    "id": "NH-06",
    "stationNumber": "NH06",
    "lineId": "meitetsu_nagoya",
    "number": 6,
    "name": "名電赤坂",
    "nameKana": 'めいでんあかさか',
    "nameEn": 'Meiden Akasaka',
    "lat": 34.859158,
    "lng": 137.311335,
    "transfers": [],
    "address": '愛知県豊川市赤坂町松本35番地2',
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
    "id": "NH-07",
    "stationNumber": "NH07",
    "lineId": "meitetsu_nagoya",
    "number": 7,
    "name": "名電長沢",
    "nameKana": 'めいでんながさわ',
    "nameEn": 'Meiden Nagasawa',
    "lat": 34.871634,
    "lng": 137.288186,
    "transfers": [],
    "address": '愛知県豊川市長沢町音羽36番地',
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
    "id": "NH-08",
    "stationNumber": "NH08",
    "lineId": "meitetsu_nagoya",
    "number": 8,
    "name": "本宿",
    "nameKana": "もとじゅく",
    "nameEn": 'Motojuku',
    "lat": 34.893149,
    "lng": 137.259779,
    "transfers": [],
    "address": "愛知県岡崎市本宿町",
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-09",
    "stationNumber": "NH09",
    "lineId": "meitetsu_nagoya",
    "number": 9,
    "name": "名電山中",
    "nameKana": 'めいでんやまなか',
    "nameEn": 'Meiden Yamanaka',
    "lat": 34.899563,
    "lng": 137.242695,
    "transfers": [],
    "address": '愛知県岡崎市舞木町字山中町62番地4',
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
    "id": "NH-10",
    "stationNumber": "NH10",
    "lineId": "meitetsu_nagoya",
    "number": 10,
    "name": "藤川",
    "nameKana": 'ふじかわ',
    "nameEn": 'Fujikawa',
    "lat": 34.913318,
    "lng": 137.218446,
    "transfers": [],
    "address": '愛知県岡崎市藤川町字松本182',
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
    "id": "NH-11",
    "stationNumber": "NH11",
    "lineId": "meitetsu_nagoya",
    "number": 11,
    "name": "美合",
    "nameKana": 'みあい',
    "nameEn": 'Miai',
    "lat": 34.923767,
    "lng": 137.196318,
    "transfers": [],
    "address": '愛知県岡崎市美合町字一ノ久保1-64',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-12",
    "stationNumber": "NH12",
    "lineId": "meitetsu_nagoya",
    "number": 12,
    "name": "男川",
    "nameKana": 'おとがわ',
    "nameEn": 'Otogawa',
    "lat": 34.937517,
    "lng": 137.18324,
    "transfers": [],
    "address": '愛知県岡崎市大西町字揚枝3番地',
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
    "id": "NH-13",
    "stationNumber": "NH13",
    "lineId": "meitetsu_nagoya",
    "number": 13,
    "name": "東岡崎",
    "nameKana": 'ひがしおかざき',
    "nameEn": 'Higashi-Okazaki',
    "lat": 34.951875,
    "lng": 137.16749,
    "transfers": [],
    "address": '愛知県岡崎市明大寺本町4丁目70番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-14",
    "stationNumber": "NH14",
    "lineId": "meitetsu_nagoya",
    "number": 14,
    "name": "岡崎公園前",
    "nameKana": 'おかざきこうえんまえ',
    "nameEn": 'Okazakikōen-mae',
    "lat": 34.955121,
    "lng": 137.152872,
    "transfers": [
      "愛知環状鉄道線"
    ],
    "address": '愛知県岡崎市中岡崎町15番地2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-15",
    "stationNumber": "NH15",
    "lineId": "meitetsu_nagoya",
    "number": 15,
    "name": "矢作橋",
    "nameKana": 'やはぎばし',
    "nameEn": 'Yahagibashi',
    "lat": 34.961225,
    "lng": 137.139576,
    "transfers": [],
    "address": '愛知県岡崎市矢作町字馬乗46',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-16",
    "stationNumber": "NH16",
    "lineId": "meitetsu_nagoya",
    "number": 16,
    "name": "宇頭",
    "nameKana": 'うとう',
    "nameEn": 'Utō',
    "lat": 34.971196,
    "lng": 137.118405,
    "transfers": [],
    "address": '愛知県岡崎市宇頭町字山ノ神2番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-17",
    "stationNumber": "NH17",
    "lineId": "meitetsu_nagoya",
    "number": 17,
    "name": "新安城",
    "nameKana": 'しんあんじょう',
    "nameEn": 'Shin-Anjō',
    "lat": 34.987094,
    "lng": 137.085284,
    "transfers": [
      "名鉄西尾線"
    ],
    "address": '愛知県安城市東栄町1丁目1-5',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-18",
    "stationNumber": "NH18",
    "lineId": "meitetsu_nagoya",
    "number": 18,
    "name": "牛田",
    "nameKana": 'うしだ',
    "nameEn": 'Ushida',
    "lat": 34.999,
    "lng": 137.061419,
    "transfers": [],
    "address": '愛知県知立市牛田1丁目84番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-19",
    "stationNumber": "NH19",
    "lineId": "meitetsu_nagoya",
    "number": 19,
    "name": "知立",
    "nameKana": 'ちりゅう',
    "nameEn": 'Chiryuu',
    "lat": 35.005847,
    "lng": 137.039909,
    "transfers": [
      "名鉄三河線（山線）",
      "名鉄三河線（海線）"
    ],
    "address": '愛知県知立市栄2丁目60',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-20",
    "stationNumber": "NH20",
    "lineId": "meitetsu_nagoya",
    "number": 20,
    "name": "一ツ木",
    "nameKana": 'ひとつぎ',
    "nameEn": 'Hitotsugi',
    "lat": 35.013838,
    "lng": 137.025217,
    "transfers": [],
    "address": '愛知県刈谷市一ツ木町5丁目5-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-21",
    "stationNumber": "NH21",
    "lineId": "meitetsu_nagoya",
    "number": 21,
    "name": "富士松",
    "nameKana": 'ふじまつ',
    "nameEn": 'Fujimatsu',
    "lat": 35.029461,
    "lng": 137.016659,
    "transfers": [],
    "address": '愛知県刈谷市今川町1丁目805',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-22",
    "stationNumber": "NH22",
    "lineId": "meitetsu_nagoya",
    "number": 22,
    "name": "豊明",
    "nameKana": 'とよあけ',
    "nameEn": 'Toyoake',
    "lat": 35.040842,
    "lng": 137.008495,
    "transfers": [],
    "address": '愛知県豊明市阿野町明定131番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-23",
    "stationNumber": "NH23",
    "lineId": "meitetsu_nagoya",
    "number": 23,
    "name": "前後",
    "nameKana": 'ぜんご',
    "nameEn": 'Zengo',
    "lat": 35.052245,
    "lng": 136.995605,
    "transfers": [],
    "address": '愛知県豊明市前後町善江1634-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-24",
    "stationNumber": "NH24",
    "lineId": "meitetsu_nagoya",
    "number": 24,
    "name": "中京競馬場前",
    "nameKana": 'ちゅうきょうけいばじょうまえ',
    "nameEn": 'Chūkyō-keibajō-mae',
    "lat": 35.061387,
    "lng": 136.981333,
    "transfers": [],
    "address": '愛知県名古屋市緑区大将ケ根2丁目1272',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-25",
    "stationNumber": "NH25",
    "lineId": "meitetsu_nagoya",
    "number": 25,
    "name": "有松",
    "nameKana": 'ありまつ',
    "nameEn": 'Arimatsu',
    "lat": 35.067334,
    "lng": 136.971667,
    "transfers": [],
    "address": '愛知県名古屋市緑区有松2102',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-26",
    "stationNumber": "NH26",
    "lineId": "meitetsu_nagoya",
    "number": 26,
    "name": "左京山",
    "nameKana": 'さきょうやま',
    "nameEn": 'Sakyōyama',
    "lat": 35.070664,
    "lng": 136.960047,
    "transfers": [],
    "address": '愛知県名古屋市緑区左京山405',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-27",
    "stationNumber": "NH27",
    "lineId": "meitetsu_nagoya",
    "number": 27,
    "name": "鳴海",
    "nameKana": 'なるみ',
    "nameEn": 'Narumi',
    "lat": 35.078412,
    "lng": 136.950677,
    "transfers": [],
    "address": '愛知県名古屋市緑区鳴海町向田1-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NH-28",
    "stationNumber": "NH28",
    "lineId": "meitetsu_nagoya",
    "number": 28,
    "name": "本星崎",
    "nameKana": 'もとほしざき',
    "nameEn": 'Moto-Hoshizaki',
    "lat": 35.087145,
    "lng": 136.937547,
    "transfers": [],
    "address": '愛知県名古屋市南区星宮町301番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-29",
    "stationNumber": "NH29",
    "lineId": "meitetsu_nagoya",
    "number": 29,
    "name": "本笠寺",
    "nameKana": 'もとかさでら',
    "nameEn": 'Moto-Kasadera',
    "lat": 35.099198,
    "lng": 136.933396,
    "transfers": [],
    "address": '愛知県名古屋市南区前浜通7丁目3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-30",
    "stationNumber": "NH30",
    "lineId": "meitetsu_nagoya",
    "number": 30,
    "name": "桜",
    "nameKana": 'さくら',
    "nameEn": 'Sakura',
    "lat": 35.106269,
    "lng": 136.934629,
    "transfers": [],
    "address": '愛知県名古屋市南区呼続4丁目27-15',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-31",
    "stationNumber": "NH31",
    "lineId": "meitetsu_nagoya",
    "number": 31,
    "name": "呼続",
    "nameKana": 'よびつぎ',
    "nameEn": 'Yobitsugi',
    "lat": 35.114568,
    "lng": 136.930553,
    "transfers": [],
    "address": '愛知県名古屋市南区呼続1丁目1-17',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-32",
    "stationNumber": "NH32",
    "lineId": "meitetsu_nagoya",
    "number": 32,
    "name": "堀田",
    "nameKana": 'ほりた',
    "nameEn": 'Horita',
    "lat": 35.120211,
    "lng": 136.919808,
    "transfers": [],
    "address": '愛知県名古屋市瑞穂区苗代町25-18',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-33",
    "stationNumber": "NH33",
    "lineId": "meitetsu_nagoya",
    "number": 33,
    "name": "神宮前",
    "nameKana": 'じんぐうまえ',
    "nameEn": 'Jingū-mae',
    "lat": 35.125591,
    "lng": 136.912502,
    "transfers": [
      "名鉄常滑線"
    ],
    "address": '愛知県名古屋市熱田区三本松町18-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "NH-34",
    "stationNumber": "NH34",
    "lineId": "meitetsu_nagoya",
    "number": 34,
    "name": "金山",
    "nameKana": 'かなやま',
    "nameEn": 'Kanayama',
    "lat": 35.142933,
    "lng": 136.900784,
    "transfers": [
      "JR東海道本線（豊橋～米原）",
      "JR中央本線（名古屋～塩尻）",
      "名古屋市営地下鉄名城線",
      "名古屋市営地下鉄名港線"
    ],
    "address": '愛知県名古屋市熱田区金山一丁目',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "NH-35",
    "stationNumber": "NH35",
    "lineId": "meitetsu_nagoya",
    "number": 35,
    "name": "山王",
    "nameKana": 'さんのう',
    "nameEn": 'Sannō',
    "lat": 35.151394,
    "lng": 136.888762,
    "transfers": [],
    "address": '愛知県名古屋市中川区山王3丁目13-3',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-36",
    "stationNumber": "NH36",
    "lineId": "meitetsu_nagoya",
    "number": 36,
    "name": "名鉄名古屋",
    "nameKana": 'めいてつなごや',
    "nameEn": 'Meitetsu Nagoya',
    "lat": 35.169095,
    "lng": 136.883975,
    "transfers": [
      "JR東海道新幹線",
      "JR東海道本線（豊橋～米原）",
      "JR中央本線（名古屋～塩尻）",
      "JR関西本線（名古屋～亀山）",
      "名古屋市営地下鉄東山線",
      "名古屋市営地下鉄桜通線",
      "あおなみ線",
      "近鉄名古屋線"
    ],
    "address": '愛知県名古屋市中村区名駅1丁目2-4',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "NH-37",
    "stationNumber": "NH37",
    "lineId": "meitetsu_nagoya",
    "number": 37,
    "name": "栄生",
    "nameKana": 'さこう',
    "nameEn": 'Sakō',
    "lat": 35.183322,
    "lng": 136.873462,
    "transfers": [],
    "address": '愛知県名古屋市西区栄生2丁目5-11',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-38",
    "stationNumber": "NH38",
    "lineId": "meitetsu_nagoya",
    "number": 38,
    "name": "東枇杷島",
    "nameKana": 'ひがしびわじま',
    "nameEn": 'Higashi-Biwajima',
    "lat": 35.189587,
    "lng": 136.870122,
    "transfers": [],
    "address": '愛知県名古屋市西区枇杷島1丁目18-9',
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
    "id": "NH-39",
    "stationNumber": "NH39",
    "lineId": "meitetsu_nagoya",
    "number": 39,
    "name": "西枇杷島",
    "nameKana": 'にしびわじま',
    "nameEn": 'Nishi-Biwajima',
    "lat": 35.195132,
    "lng": 136.865244,
    "transfers": [],
    "address": '愛知県清須市西枇杷島町川口37-2',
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
    "id": "NH-40",
    "stationNumber": "NH40",
    "lineId": "meitetsu_nagoya",
    "number": 40,
    "name": "二ツ杁",
    "nameKana": 'ふたついり',
    "nameEn": 'Futatsuiri',
    "lat": 35.194734,
    "lng": 136.859309,
    "transfers": [],
    "address": '愛知県清須市西枇杷島町芳野二丁目59番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-41",
    "stationNumber": "NH41",
    "lineId": "meitetsu_nagoya",
    "number": 41,
    "name": "新川橋",
    "nameKana": 'しんかわばし',
    "nameEn": 'Shinkawa-Bashi',
    "lat": 35.195642,
    "lng": 136.851981,
    "transfers": [],
    "address": '愛知県清須市土器野199-1',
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
    "id": "NH-42",
    "stationNumber": "NH42",
    "lineId": "meitetsu_nagoya",
    "number": 42,
    "name": "須ヶ口",
    "nameKana": 'すかぐち',
    "nameEn": 'Sukaguchi',
    "lat": 35.19881,
    "lng": 136.846098,
    "transfers": [
      "名鉄津島線"
    ],
    "address": '愛知県清須市須ヶ口1725番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp'],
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
    "id": "NH-43",
    "stationNumber": "NH43",
    "lineId": "meitetsu_nagoya",
    "number": 43,
    "name": "丸ノ内",
    "nameKana": "まるのうち",
    "nameEn": 'Marunouchi',
    "lat": 35.204882,
    "lng": 136.841895,
    "transfers": [],
    "address": "愛知県清須市西枇杷島町丸ノ内",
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
    "id": "NH-44",
    "stationNumber": "NH44",
    "lineId": "meitetsu_nagoya",
    "number": 44,
    "name": "新清洲",
    "nameKana": 'しんきよす',
    "nameEn": 'Shin-Kiyosu',
    "lat": 35.211225,
    "lng": 136.835547,
    "transfers": [],
    "address": '愛知県清須市新清洲1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-45",
    "stationNumber": "NH45",
    "lineId": "meitetsu_nagoya",
    "number": 45,
    "name": "大里",
    "nameKana": 'おおさと',
    "nameEn": 'Ōsato',
    "lat": 35.226383,
    "lng": 136.818432,
    "transfers": [],
    "address": '愛知県稲沢市奥田町三十番神7133番地1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp'],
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
    "id": "NH-46",
    "stationNumber": "NH46",
    "lineId": "meitetsu_nagoya",
    "number": 46,
    "name": "奥田",
    "nameKana": 'おくだ',
    "nameEn": 'Okuda',
    "lat": 35.235738,
    "lng": 136.810823,
    "transfers": [],
    "address": '愛知県稲沢市奥田町木之内2195-4',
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
    "id": "NH-47",
    "stationNumber": "NH47",
    "lineId": "meitetsu_nagoya",
    "number": 47,
    "name": "国府宮",
    "nameKana": 'こうのみや',
    "nameEn": 'Kōnomiya',
    "lat": 35.254121,
    "lng": 136.80299,
    "transfers": [],
    "address": '愛知県稲沢市松下1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "NH-48",
    "stationNumber": "NH48",
    "lineId": "meitetsu_nagoya",
    "number": 48,
    "name": "島氏永",
    "nameKana": 'しまうじなが',
    "nameEn": 'Shima-Ujinaga',
    "lat": 35.271257,
    "lng": 136.800878,
    "transfers": [],
    "address": '愛知県一宮市大和町氏永字下垂534-3',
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
    "id": "NH-49",
    "stationNumber": "NH49",
    "lineId": "meitetsu_nagoya",
    "number": 49,
    "name": "妙興寺",
    "nameKana": 'みょうこうじ',
    "nameEn": 'Myōkōji',
    "lat": 35.287839,
    "lng": 136.798342,
    "transfers": [],
    "address": '愛知県一宮市大和町妙興寺北浦宮地48',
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
    "id": "NH-50",
    "stationNumber": "NH50",
    "lineId": "meitetsu_nagoya",
    "number": 50,
    "name": "名鉄一宮",
    "nameKana": 'めいてついちのみや',
    "nameEn": 'Meitetsu-Ichinomiya',
    "lat": 35.302243,
    "lng": 136.796836,
    "transfers": [
      "JR東海道本線（豊橋～米原）",
      "名鉄尾西線"
    ],
    "address": '愛知県一宮市新生1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
    "id": "NH-51",
    "stationNumber": "NH51",
    "lineId": "meitetsu_nagoya",
    "number": 51,
    "name": "今伊勢",
    "nameKana": 'いまいせ',
    "nameEn": 'Imaise',
    "lat": 35.31814,
    "lng": 136.789407,
    "transfers": [],
    "address": '愛知県一宮市今伊勢町宮後字壱丁野40番地2',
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
    "id": "NH-52",
    "stationNumber": "NH52",
    "lineId": "meitetsu_nagoya",
    "number": 52,
    "name": "石刀",
    "nameKana": 'いわと',
    "nameEn": 'Iwato',
    "lat": 35.326295,
    "lng": 136.785415,
    "transfers": [],
    "address": '愛知県一宮市今伊勢町馬寄字西流19番地1',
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
    "id": "NH-53",
    "stationNumber": "NH53",
    "lineId": "meitetsu_nagoya",
    "number": 53,
    "name": "新木曽川",
    "nameKana": 'しんきそがわ',
    "nameEn": 'Shin-Kisogawa',
    "lat": 35.342114,
    "lng": 136.779403,
    "transfers": [],
    "address": '愛知県一宮市木曽川町黒田三ノ通り203番地',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-54",
    "stationNumber": "NH54",
    "lineId": "meitetsu_nagoya",
    "number": 54,
    "name": "黒田",
    "nameKana": 'くろだ',
    "nameEn": 'Kuroda',
    "lat": 35.350281,
    "lng": 136.777453,
    "transfers": [],
    "address": '愛知県一宮市木曽川町黒田字西針口北ノ切12番地4',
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
    "id": "NH-55",
    "stationNumber": "NH55",
    "lineId": "meitetsu_nagoya",
    "number": 55,
    "name": "木曽川堤",
    "nameKana": 'きそがわづつみ',
    "nameEn": 'Kisogawazutsumi',
    "lat": 35.365208,
    "lng": 136.770344,
    "transfers": [],
    "address": '愛知県一宮市北方町北方字畑下裏34',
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
    "id": "NH-56",
    "stationNumber": "NH56",
    "lineId": "meitetsu_nagoya",
    "number": 56,
    "name": "笠松",
    "nameKana": 'かさまつ',
    "nameEn": 'Kasamatsu',
    "lat": 35.374345,
    "lng": 136.764309,
    "transfers": [
      "名鉄竹鼻線"
    ],
    "address": '岐阜県羽島郡笠松町西金池町1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'rapid_exp', 'limited_exp', 'rapid_limited_exp'],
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
    "id": "NH-57",
    "stationNumber": "NH57",
    "lineId": "meitetsu_nagoya",
    "number": 57,
    "name": "岐南",
    "nameKana": 'ぎなん',
    "nameEn": 'Ginan',
    "lat": 35.390218,
    "lng": 136.769231,
    "transfers": [],
    "address": '岐阜県羽島郡岐南町下印食四丁目69番地1',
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
    "id": "NH-58",
    "stationNumber": "NH58",
    "lineId": "meitetsu_nagoya",
    "number": 58,
    "name": "茶所",
    "nameKana": 'ちゃじょ',
    "nameEn": 'Chajo',
    "lat": 35.402291,
    "lng": 136.768864,
    "transfers": [],
    "address": '岐阜県岐阜市加納八幡町28',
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
    "id": "NH-59",
    "stationNumber": "NH59",
    "lineId": "meitetsu_nagoya",
    "number": 59,
    "name": "加納",
    "nameKana": 'かのう',
    "nameEn": 'Kanō',
    "lat": 35.405104,
    "lng": 136.766221,
    "transfers": [],
    "address": '岐阜県岐阜市竜田町九丁目3番地1',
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
    "id": "NH-60",
    "stationNumber": "NH60",
    "lineId": "meitetsu_nagoya",
    "number": 60,
    "name": "名鉄岐阜",
    "nameKana": 'めいてつぎふ',
    "nameEn": 'Meitetsu Gifu',
    "lat": 35.411461,
    "lng": 136.760154,
    "transfers": [
      "JR東海道本線（豊橋～米原）",
      "JR高山本線",
      "名鉄各務原線"
    ],
    "address": '岐阜県岐阜市長住町2丁目11-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "semi_exp",
      "express",
      "rapid_exp",
      "limited_exp",
      "rapid_limited_exp",
      "mu_sky"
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
