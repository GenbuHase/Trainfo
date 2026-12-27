import type { Station } from '../../../types';

export const HAPI_LINE_FUKUI_STATIONS: Station[] = [
  {
    "id": "HLF-01",
    "lineId": "hapi_line_fukui",
    "number": 1,
    "name": "敦賀",
    "nameKana": 'つるが',
    "nameEn": 'Tsuruga',
    "lat": 35.644947,
    "lng": 136.076356,
    "transfers": [
      "JR北陸新幹線",
      "JR北陸本線（米原～敦賀）",
      "JR小浜線"
    ],
    "address": '福井県敦賀市鉄輪町一丁目1-24',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "HLF-02",
    "lineId": "hapi_line_fukui",
    "number": 2,
    "name": "南今庄",
    "nameKana": 'みなみいまじょう',
    "nameEn": 'Minami-Imajō',
    "lat": 35.757558,
    "lng": 136.184584,
    "transfers": [],
    "address": '福井県南条郡南越前町南今庄7字10番地',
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
    "id": "HLF-03",
    "lineId": "hapi_line_fukui",
    "number": 3,
    "name": "今庄",
    "nameKana": 'いまじょう',
    "nameEn": 'Imajō',
    "lat": 35.773575,
    "lng": 136.19854,
    "transfers": [],
    "address": '福井県南条郡南越前町今庄74-6',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "HLF-04",
    "lineId": "hapi_line_fukui",
    "number": 4,
    "name": "湯尾",
    "nameKana": 'ゆのお',
    "nameEn": 'Yunoo',
    "lat": 35.80331,
    "lng": 136.192971,
    "transfers": [],
    "address": '福井県南条郡南越前町湯尾19字3番地',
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
    "id": "HLF-05",
    "lineId": "hapi_line_fukui",
    "number": 5,
    "name": "南条",
    "nameKana": 'なんじょう',
    "nameEn": 'Nanjo',
    "lat": 35.832199,
    "lng": 136.193084,
    "transfers": [],
    "address": '福井県南条郡南越前町西大道19‐2',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "HLF-06",
    "lineId": "hapi_line_fukui",
    "number": 6,
    "name": "王子保",
    "nameKana": 'おうしお',
    "nameEn": 'Oshio',
    "lat": 35.866318,
    "lng": 136.165571,
    "transfers": [],
    "address": '福井県越前市四郎丸町55-4',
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
    "id": "HLF-07",
    "lineId": "hapi_line_fukui",
    "number": 7,
    "name": "武生",
    "nameKana": 'たけふ',
    "nameEn": 'Takefu',
    "lat": 35.903091,
    "lng": 136.171121,
    "transfers": [
      "福井鉄道福武線"
    ],
    "address": '福井県越前市府中1丁目1-1',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "HLF-08",
    "lineId": "hapi_line_fukui",
    "number": 8,
    "name": "鯖江",
    "nameKana": 'さばえ',
    "nameEn": 'Sabae',
    "lat": 35.943606,
    "lng": 136.188985,
    "transfers": [],
    "address": '福井県鯖江市日ノ出町1番2号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "HLF-09",
    "lineId": "hapi_line_fukui",
    "number": 9,
    "name": "北鯖江",
    "nameKana": 'きたさばえ',
    "nameEn": 'Kita-Sabae',
    "lat": 35.97176,
    "lng": 136.198494,
    "transfers": [],
    "address": '福井県鯖江市下河端町61',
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
    "id": "HLF-10",
    "lineId": "hapi_line_fukui",
    "number": 10,
    "name": "大土呂",
    "nameKana": 'おおどろ',
    "nameEn": 'Odoro',
    "lat": 36.01008,
    "lng": 136.216447,
    "transfers": [],
    "address": '福井県福井市半田町17-6',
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
    "id": "HLF-11",
    "lineId": "hapi_line_fukui",
    "number": 11,
    "name": "越前花堂",
    "nameKana": 'えちぜんはなんどう',
    "nameEn": 'Echizen-Hanandō',
    "lat": 36.038728,
    "lng": 136.218092,
    "transfers": [
      "JR越美北線（九頭竜線）"
    ],
    "address": '福井県福井市花堂中1丁目1-12',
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
    "id": "HLF-12",
    "lineId": "hapi_line_fukui",
    "number": 12,
    "name": "福井",
    "nameKana": 'ふくい',
    "nameEn": 'Fukui',
    "lat": 36.061953,
    "lng": 136.223055,
    "transfers": [
      "JR北陸新幹線",
      "えちぜん鉄道勝山永平寺線",
      "えちぜん鉄道三国芦原線",
      "福井鉄道福武線"
    ],
    "address": '福井県福井市中央1丁目1番1号',
    "platforms": {
      "inbound": "上りホーム",
      "outbound": "下りホーム"
    },
    "stoppingTypes": [
      "local",
      "rapid"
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
    "id": "HLF-13",
    "lineId": "hapi_line_fukui",
    "number": 13,
    "name": "森田",
    "nameKana": 'もりた',
    "nameEn": 'Morita',
    "lat": 36.109644,
    "lng": 136.222633,
    "transfers": [],
    "address": '福井県福井市栄町第10号46番地',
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
    "id": "HLF-14",
    "lineId": "hapi_line_fukui",
    "number": 14,
    "name": "春江",
    "nameKana": 'はるえ',
    "nameEn": 'Harue',
    "lat": 36.129411,
    "lng": 136.228785,
    "transfers": [],
    "address": '福井県坂井市春江町中筋1-1',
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
    "id": "HLF-15",
    "lineId": "hapi_line_fukui",
    "number": 15,
    "name": "丸岡",
    "nameKana": 'まるおか',
    "nameEn": 'Maruoka',
    "lat": 36.162769,
    "lng": 136.233513,
    "transfers": [],
    "address": '福井県坂井市坂井町上新庄第46-24',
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
    "id": "HLF-16",
    "lineId": "hapi_line_fukui",
    "number": 16,
    "name": "芦原温泉",
    "nameKana": 'あわらおんせん',
    "nameEn": 'Awaraonsen',
    "lat": 36.214538,
    "lng": 136.235108,
    "transfers": [
      "JR北陸新幹線"
    ],
    "address": '福井県あわら市春宮1丁目12-15',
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
      "ticketOffice": false
    }
  },
  {
    "id": "HLF-17",
    "lineId": "hapi_line_fukui",
    "number": 17,
    "name": "細呂木",
    "nameKana": 'ほそろぎ',
    "nameEn": 'Hosorogi',
    "lat": 36.240937,
    "lng": 136.256938,
    "transfers": [],
    "address": '福井県あわら市青ノ木40-43',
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
    "id": "HLF-18",
    "lineId": "hapi_line_fukui",
    "number": 18,
    "name": "牛ノ谷",
    "nameKana": 'うしのや',
    "nameEn": 'Ushinoya',
    "lat": 36.258725,
    "lng": 136.281404,
    "transfers": [],
    "address": '福井県あわら市牛ノ谷36-11',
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
    "id": "HLF-19",
    "lineId": "hapi_line_fukui",
    "number": 19,
    "name": "大聖寺",
    "nameKana": 'だいしょうじ',
    "nameEn": 'Daishōji',
    "lat": 36.300502,
    "lng": 136.314323,
    "transfers": [
      "IRいしかわ鉄道線"
    ],
    "address": '石川県加賀市熊坂町イ136',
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
