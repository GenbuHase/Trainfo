import type { Station } from '../../../types';

export const KINTETSU_NAGOYA_STATIONS: Station[] = [
  {
    "id": "KEN-01",
    "stationNumber": "E01",
    "lineId": "kintetsu_nagoya",
    "number": 1,
    "name": "近鉄名古屋",
    "nameKana": 'きんてつなごや',
    "nameEn": 'Kintetsu-Nagoya',
    "lat": 35.169795,
    "lng": 136.883702,
    "transfers": [
      "JR東海道新幹線",
      "JR東海道本線（豊橋～米原）",
      "JR中央本線（名古屋～塩尻）",
      "JR関西本線（名古屋～亀山）",
      "名古屋市営地下鉄東山線",
      "名古屋市営地下鉄桜通線",
      "あおなみ線",
      "名鉄名古屋本線"
    ],
    "address": '愛知県名古屋市中村区名駅1丁目2-2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'limited_exp'],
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
    "id": "KEN-02",
    "stationNumber": "E02",
    "lineId": "kintetsu_nagoya",
    "number": 2,
    "name": "米野",
    "nameKana": 'こめの',
    "nameEn": 'Komeno',
    "lat": 35.161188,
    "lng": 136.879528,
    "transfers": [],
    "address": '愛知県名古屋市中村区平池町4丁目48-1',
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
    "id": "KEN-03",
    "stationNumber": "E03",
    "lineId": "kintetsu_nagoya",
    "number": 3,
    "name": "黄金",
    "nameKana": 'こがね',
    "nameEn": 'Kogane',
    "lat": 35.156189,
    "lng": 136.870609,
    "transfers": [],
    "address": '愛知県名古屋市中村区黄金通8丁目16',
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
    "id": "KEN-04",
    "stationNumber": "E04",
    "lineId": "kintetsu_nagoya",
    "number": 4,
    "name": "烏森",
    "nameKana": 'かすもり',
    "nameEn": 'Kasumori',
    "lat": 35.152975,
    "lng": 136.863828,
    "transfers": [],
    "address": '愛知県名古屋市中村区牛田通4丁目5',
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
    "id": "KEN-05",
    "stationNumber": "E05",
    "lineId": "kintetsu_nagoya",
    "number": 5,
    "name": "近鉄八田",
    "nameKana": 'きんてつはった',
    "nameEn": 'Kintetsu Hatta',
    "lat": 35.149536,
    "lng": 136.853928,
    "transfers": [],
    "address": '愛知県名古屋市中村区八田町字長田163-3',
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
    "id": "KEN-06",
    "stationNumber": "E06",
    "lineId": "kintetsu_nagoya",
    "number": 6,
    "name": "伏屋",
    "nameKana": 'ふしや',
    "nameEn": 'Fushiya',
    "lat": 35.140149,
    "lng": 136.827654,
    "transfers": [],
    "address": '愛知県名古屋市中川区伏屋2丁目28-11',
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
    "id": "KEN-07",
    "stationNumber": "E07",
    "lineId": "kintetsu_nagoya",
    "number": 7,
    "name": "戸田",
    "nameKana": 'とだ',
    "nameEn": 'Toda',
    "lat": 35.132751,
    "lng": 136.807746,
    "transfers": [],
    "address": '愛知県名古屋市中川区水里3丁目137',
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
    "id": "KEN-08",
    "stationNumber": "E08",
    "lineId": "kintetsu_nagoya",
    "number": 8,
    "name": "近鉄蟹江",
    "nameKana": 'きんてつかにえ',
    "nameEn": 'Kintetsu-Kanie',
    "lat": 35.129626,
    "lng": 136.794664,
    "transfers": [],
    "address": '愛知県海部郡蟹江町本町11丁目300',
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
    "id": "KEN-09",
    "stationNumber": "E09",
    "lineId": "kintetsu_nagoya",
    "number": 9,
    "name": "富吉",
    "nameKana": 'とみよし',
    "nameEn": 'Tomiyoshi',
    "lat": 35.123306,
    "lng": 136.768644,
    "transfers": [],
    "address": '愛知県海部郡蟹江町富吉1丁目723',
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
    "id": "KEN-10",
    "stationNumber": "E10",
    "lineId": "kintetsu_nagoya",
    "number": 10,
    "name": "佐古木",
    "nameKana": 'さこぎ',
    "nameEn": 'Sakogi',
    "lat": 35.119379,
    "lng": 136.751874,
    "transfers": [],
    "address": '愛知県弥富市佐古木六丁目227-2',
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
    "id": "KEN-11",
    "stationNumber": "E11",
    "lineId": "kintetsu_nagoya",
    "number": 11,
    "name": "近鉄弥富",
    "nameKana": 'きんてつやとみ',
    "nameEn": 'Kintetsu-Yatomi',
    "lat": 35.113556,
    "lng": 136.727405,
    "transfers": [
      "JR関西本線（名古屋～亀山）",
      "名鉄尾西線"
    ],
    "address": '愛知県弥富市鯏浦町西前新田51',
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
    "id": "KEN-12",
    "stationNumber": "E12",
    "lineId": "kintetsu_nagoya",
    "number": 12,
    "name": "近鉄長島",
    "nameKana": 'きんてつながしま',
    "nameEn": 'Kintetsu Nagashima',
    "lat": 35.097901,
    "lng": 136.696623,
    "transfers": [],
    "address": '三重県桑名市長島町西外面1648',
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
    "id": "KEN-13",
    "stationNumber": "E13",
    "lineId": "kintetsu_nagoya",
    "number": 13,
    "name": "桑名",
    "nameKana": 'くわな',
    "nameEn": 'Kwana',
    "lat": 35.067145,
    "lng": 136.683356,
    "transfers": [
      "JR関西本線（名古屋～亀山）",
      "養老鉄道養老線",
      "三岐鉄道北勢線"
    ],
    "address": '三重県桑名市大字桑名',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'limited_exp'],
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
    "id": "KEN-14",
    "stationNumber": "E14",
    "lineId": "kintetsu_nagoya",
    "number": 14,
    "name": "益生",
    "nameKana": 'ますお',
    "nameEn": 'Masuo',
    "lat": 35.058269,
    "lng": 136.678686,
    "transfers": [],
    "address": '三重県桑名市大字矢田771',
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
    "id": "KEN-15",
    "stationNumber": "E15",
    "lineId": "kintetsu_nagoya",
    "number": 15,
    "name": "伊勢朝日",
    "nameKana": 'いせあさひ',
    "nameEn": 'Iseasahi',
    "lat": 35.038617,
    "lng": 136.668928,
    "transfers": [],
    "address": '三重県三重郡朝日町大字小向739-2',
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
    "id": "KEN-16",
    "stationNumber": "E16",
    "lineId": "kintetsu_nagoya",
    "number": 16,
    "name": "川越富洲原",
    "nameKana": 'かわごえとみすはら',
    "nameEn": 'Kawagoe Tomisuhara',
    "lat": 35.016422,
    "lng": 136.659886,
    "transfers": [],
    "address": '三重県三重郡川越町大字豊田275',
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
    "id": "KEN-17",
    "stationNumber": "E17",
    "lineId": "kintetsu_nagoya",
    "number": 17,
    "name": "近鉄富田",
    "nameKana": 'きんてつとみだ',
    "nameEn": 'Kintetsu Tomida',
    "lat": 35.006404,
    "lng": 136.649302,
    "transfers": [
      "三岐鉄道三岐線"
    ],
    "address": '三重県四日市市富田1丁目26-19',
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
    "id": "KEN-18",
    "stationNumber": "E18",
    "lineId": "kintetsu_nagoya",
    "number": 18,
    "name": "霞ヶ浦",
    "nameKana": 'かすみがうら',
    "nameEn": 'Kasumigaura',
    "lat": 34.993072,
    "lng": 136.636541,
    "transfers": [],
    "address": '三重県四日市市八田１丁目14-2',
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
    "id": "KEN-19",
    "stationNumber": "E19",
    "lineId": "kintetsu_nagoya",
    "number": 19,
    "name": "阿倉川",
    "nameKana": 'あくらがわ',
    "nameEn": 'Akuragawa',
    "lat": 34.985066,
    "lng": 136.629277,
    "transfers": [],
    "address": '三重県四日市市阿倉川町8-9',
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
    "id": "KEN-20",
    "stationNumber": "E20",
    "lineId": "kintetsu_nagoya",
    "number": 20,
    "name": "川原町",
    "nameKana": 'かわらまち',
    "nameEn": 'Kawaramachi',
    "lat": 34.976952,
    "lng": 136.623044,
    "transfers": [],
    "address": '三重県四日市市本郷町1-1',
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
    "id": "KEN-21",
    "stationNumber": "E21",
    "lineId": "kintetsu_nagoya",
    "number": 21,
    "name": "近鉄四日市",
    "nameKana": 'きんてつよっかいち',
    "nameEn": 'Kintetsu-Yokkaichi',
    "lat": 34.967059,
    "lng": 136.618629,
    "transfers": [
      "近鉄湯の山線",
      "四日市あすなろう鉄道内部線"
    ],
    "address": '三重県四日市市安島1丁目1-56',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'semi_exp', 'express', 'limited_exp'],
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
    "id": "KEN-22",
    "stationNumber": "E22",
    "lineId": "kintetsu_nagoya",
    "number": 22,
    "name": "新正",
    "nameKana": 'しんしょう',
    "nameEn": 'Shinshyo',
    "lat": 34.95603,
    "lng": 136.618572,
    "transfers": [],
    "address": '三重県四日市市新正4丁目5-20',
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
    "id": "KEN-23",
    "stationNumber": "E23",
    "lineId": "kintetsu_nagoya",
    "number": 23,
    "name": "海山道",
    "nameKana": 'みやまど',
    "nameEn": 'Miyamado',
    "lat": 34.943148,
    "lng": 136.622993,
    "transfers": [],
    "address": '三重県四日市市海山道町2丁目80-1',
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
    "id": "KEN-24",
    "stationNumber": "E24",
    "lineId": "kintetsu_nagoya",
    "number": 24,
    "name": "塩浜",
    "nameKana": 'しおはま',
    "nameEn": 'Shiohama',
    "lat": 34.93275,
    "lng": 136.622168,
    "transfers": [],
    "address": '三重県四日市市御薗町2丁目82',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "KEN-25",
    "stationNumber": "E25",
    "lineId": "kintetsu_nagoya",
    "number": 25,
    "name": "北楠",
    "nameKana": 'きたくす',
    "nameEn": 'Kitakusu',
    "lat": 34.91604,
    "lng": 136.624888,
    "transfers": [],
    "address": '三重県四日市市楠町北五味塚2048',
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
    "id": "KEN-26",
    "stationNumber": "E26",
    "lineId": "kintetsu_nagoya",
    "number": 26,
    "name": "楠",
    "nameKana": 'くす',
    "nameEn": 'Kusu',
    "lat": 34.904657,
    "lng": 136.63105,
    "transfers": [],
    "address": '三重県四日市市楠町南川22',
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
    "id": "KEN-27",
    "stationNumber": "E27",
    "lineId": "kintetsu_nagoya",
    "number": 27,
    "name": "長太ノ浦",
    "nameKana": 'なごのうら',
    "nameEn": 'Nagonoura',
    "lat": 34.891806,
    "lng": 136.626438,
    "transfers": [],
    "address": '三重県鈴鹿市長太栄町2丁目18-19',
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
    "id": "KEN-28",
    "stationNumber": "E28",
    "lineId": "kintetsu_nagoya",
    "number": 28,
    "name": "箕田",
    "nameKana": 'みだ',
    "nameEn": 'Mida',
    "lat": 34.879742,
    "lng": 136.622128,
    "transfers": [],
    "address": '三重県鈴鹿市南堀江1丁目18-10',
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
    "id": "KEN-29",
    "stationNumber": "E29",
    "lineId": "kintetsu_nagoya",
    "number": 29,
    "name": "伊勢若松",
    "nameKana": 'いせわかまつ',
    "nameEn": 'Ise-Wakamatsu',
    "lat": 34.869617,
    "lng": 136.616861,
    "transfers": [
      "近鉄鈴鹿線"
    ],
    "address": '三重県鈴鹿市若松西4丁目17-8',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "KEN-30",
    "stationNumber": "E30",
    "lineId": "kintetsu_nagoya",
    "number": 30,
    "name": "千代崎",
    "nameKana": 'ちよざき',
    "nameEn": 'Chiyozaki',
    "lat": 34.854855,
    "lng": 136.608373,
    "transfers": [],
    "address": '三重県鈴鹿市岸岡町109-2',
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
    "id": "KEN-31",
    "stationNumber": "E31",
    "lineId": "kintetsu_nagoya",
    "number": 31,
    "name": "白子",
    "nameKana": 'しろこ',
    "nameEn": 'Shiroko',
    "lat": 34.834052,
    "lng": 136.589651,
    "transfers": [],
    "address": '三重県鈴鹿市白子駅前22-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "KEN-32",
    "stationNumber": "E32",
    "lineId": "kintetsu_nagoya",
    "number": 32,
    "name": "鼓ヶ浦",
    "nameKana": 'つづみがうら',
    "nameEn": 'Tsuzumigaura',
    "lat": 34.826165,
    "lng": 136.58119,
    "transfers": [],
    "address": '三重県鈴鹿市寺家4丁目16-16',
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
    "id": "KEN-33",
    "stationNumber": "E33",
    "lineId": "kintetsu_nagoya",
    "number": 33,
    "name": "磯山",
    "nameKana": 'いそやま',
    "nameEn": 'Isoyama',
    "lat": 34.812548,
    "lng": 136.568768,
    "transfers": [],
    "address": '三重県鈴鹿市磯山2丁目12-16',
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
    "id": "KEN-34",
    "stationNumber": "E34",
    "lineId": "kintetsu_nagoya",
    "number": 34,
    "name": "千里",
    "nameKana": 'ちさと',
    "nameEn": 'Chisato',
    "lat": 34.799023,
    "lng": 136.556642,
    "transfers": [],
    "address": '三重県津市河芸町上野106-2',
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
    "id": "KEN-35",
    "stationNumber": "E35",
    "lineId": "kintetsu_nagoya",
    "number": 35,
    "name": "豊津上野",
    "nameKana": 'とよつうえの',
    "nameEn": 'Toyotsuueno',
    "lat": 34.785484,
    "lng": 136.543391,
    "transfers": [],
    "address": '三重県津市河芸町中別保1581-1',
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
    "id": "KEN-36",
    "stationNumber": "E36",
    "lineId": "kintetsu_nagoya",
    "number": 36,
    "name": "白塚",
    "nameKana": 'しらつか',
    "nameEn": 'Shiratsuka',
    "lat": 34.770615,
    "lng": 136.532362,
    "transfers": [],
    "address": '三重県津市白塚町820-2',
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
    "id": "KEN-37",
    "stationNumber": "E37",
    "lineId": "kintetsu_nagoya",
    "number": 37,
    "name": "高田本山",
    "nameKana": 'たかだほんざん',
    "nameEn": 'Takadahonzan',
    "lat": 34.75544,
    "lng": 136.516532,
    "transfers": [],
    "address": '三重県津市一身田平野369-2',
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
    "id": "KEN-38",
    "stationNumber": "E38",
    "lineId": "kintetsu_nagoya",
    "number": 38,
    "name": "江戸橋",
    "nameKana": 'えどばし',
    "nameEn": 'Edobashi',
    "lat": 34.743913,
    "lng": 136.513859,
    "transfers": [],
    "address": '三重県津市上浜町3丁目137-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "KEN-39",
    "stationNumber": "E39",
    "lineId": "kintetsu_nagoya",
    "number": 39,
    "name": "津",
    "nameKana": 'つ',
    "nameEn": 'Tsu',
    "lat": 34.733992,
    "lng": 136.510183,
    "transfers": [
      "JR紀勢本線（亀山～新宮）",
      "伊勢鉄道伊勢線"
    ],
    "address": '三重県津市羽所町',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "KEN-40",
    "stationNumber": "E40",
    "lineId": "kintetsu_nagoya",
    "number": 40,
    "name": "津新町",
    "nameKana": 'つしんまち',
    "nameEn": 'Tsu-Shinmachi',
    "lat": 34.715765,
    "lng": 136.500126,
    "transfers": [],
    "address": '三重県津市新町1丁目5-35',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "KEN-41",
    "stationNumber": "E41",
    "lineId": "kintetsu_nagoya",
    "number": 41,
    "name": "南が丘",
    "nameKana": 'みなみがおか',
    "nameEn": 'Minamigaoka',
    "lat": 34.692485,
    "lng": 136.496937,
    "transfers": [],
    "address": '三重県津市垂水2612-59',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "KEN-42",
    "stationNumber": "E42",
    "lineId": "kintetsu_nagoya",
    "number": 42,
    "name": "久居",
    "nameKana": 'ひさい',
    "nameEn": 'Hisai',
    "lat": 34.675829,
    "lng": 136.47787,
    "transfers": [],
    "address": '三重県津市久居新町994-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
    "id": "KEN-43",
    "stationNumber": "E43",
    "lineId": "kintetsu_nagoya",
    "number": 43,
    "name": "桃園",
    "nameKana": 'ももぞの',
    "nameEn": 'Momozono',
    "lat": 34.663485,
    "lng": 136.477419,
    "transfers": [],
    "address": '三重県津市牧町375',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express'],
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
    "id": "KEN-44",
    "stationNumber": "E61",
    "lineId": "kintetsu_nagoya",
    "number": 44,
    "name": "伊勢中川",
    "nameKana": 'いせなかがわ',
    "nameEn": 'Ise-Nakagawa',
    "lat": 34.635257,
    "lng": 136.478023,
    "transfers": [
      "近鉄大阪線",
      "近鉄山田線"
    ],
    "address": '三重県松阪市嬉野中川新町1丁目93',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": ['local', 'express', 'limited_exp'],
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
