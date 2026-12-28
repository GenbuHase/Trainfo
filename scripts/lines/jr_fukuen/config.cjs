// JR福塩線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_fukuen",
  "name": "JR福塩線",
  "stationsFilePath": "src/data/lines/jr_fukuen/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_fukuen/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_fukuen/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRZ-01",
      "name": "福山",
      "yahooStationId": "27388",
      "inGroupId": null,
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-02",
      "name": "備後本庄",
      "yahooStationId": "27381",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-03",
      "name": "横尾",
      "yahooStationId": "27436",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-04",
      "name": "神辺",
      "yahooStationId": "27249",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-05",
      "name": "湯田村",
      "yahooStationId": "27435",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-06",
      "name": "道上",
      "yahooStationId": "27411",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-07",
      "name": "万能倉",
      "yahooStationId": "27409",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-08",
      "name": "駅家",
      "yahooStationId": "27214",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-09",
      "name": "近田",
      "yahooStationId": "27316",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-10",
      "name": "戸手",
      "yahooStationId": "27327",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-11",
      "name": "上戸手",
      "yahooStationId": "27239",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-12",
      "name": "新市",
      "yahooStationId": "27292",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-13",
      "name": "高木",
      "yahooStationId": "27303",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-14",
      "name": "鵜飼",
      "yahooStationId": "27206",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-15",
      "name": "府中",
      "yahooStationId": "27390",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-16",
      "name": "下川辺",
      "yahooStationId": "27283",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-17",
      "name": "中畑",
      "yahooStationId": "27337",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-18",
      "name": "河佐",
      "yahooStationId": "27247",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-19",
      "name": "備後三川",
      "yahooStationId": "27383",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-20",
      "name": "備後矢野",
      "yahooStationId": "27385",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-21",
      "name": "上下",
      "yahooStationId": "27295",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-22",
      "name": "甲奴",
      "yahooStationId": "27270",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-23",
      "name": "梶田",
      "yahooStationId": "27233",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-24",
      "name": "備後安田",
      "yahooStationId": "27384",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-25",
      "name": "吉舎",
      "yahooStationId": "27251",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-26",
      "name": "三良坂",
      "yahooStationId": "27423",
      "inGroupId": "2070",
      "outGroupId": "2071"
    },
    {
      "id": "JRZ-27",
      "name": "塩町",
      "yahooStationId": "27280",
      "inGroupId": "2070",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "サンライズ瀬戸": "limited_exp",
    "サンライズ出雲": "limited_exp",
    "スーパーはくと": "limited_exp",
    "スーパーいなば": "limited_exp",
    "やくも": "limited_exp",
    "スーパーまつかぜ": "limited_exp",
    "スーパーおき": "limited_exp",
    "しおかぜ": "limited_exp",
    "南風": "limited_exp",
    "うずしお": "limited_exp",
    "はまかぜ": "limited_exp",
    "マリンライナー": "rapid",
    "シティライナー": "rapid",
    "アクアライナー": "rapid",
    "ことぶき": "rapid",
    "みよしライナー": "rapid",
    "サンライナー": "rapid",
    "快速": "rapid",
    "通勤ライナー": "rapid",
    "安芸路ライナー": "rapid",
    "とっとりライナー": "rapid",
    "代行バス": "substitution_bus",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 153,
    "2": 307,
    "3": 205,
    "4": 168,
    "5": 97,
    "6": 197,
    "7": 116,
    "8": 140,
    "9": 103,
    "10": 159,
    "11": 123,
    "12": 163,
    "13": 105,
    "14": 94,
    "15": 299,
    "16": 288,
    "17": 233,
    "18": 572,
    "19": 347,
    "20": 302,
    "21": 299,
    "22": 201,
    "23": 350,
    "24": 361,
    "25": 445,
    "26": 357
  }
};
