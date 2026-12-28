// アストラムライン Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "astram_line",
  "name": "アストラムライン",
  "stationsFilePath": "src/data/lines/astram_line/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/astram_line/stationTimetables.json",
    "globalTimetable": "src/data/lines/astram_line/globalTimetable.json"
  },
  "stations": [
    {
      "id": "AST-01",
      "name": "本通",
      "yahooStationId": "27406",
      "inGroupId": null,
      "outGroupId": "5971"
    },
    {
      "id": "AST-02",
      "name": "県庁前",
      "yahooStationId": "27261",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-03",
      "name": "城北",
      "yahooStationId": "27296",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-04",
      "name": "新白島",
      "yahooStationId": "29748",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-05",
      "name": "白島",
      "yahooStationId": "27353",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-06",
      "name": "牛田",
      "yahooStationId": "27207",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-07",
      "name": "不動院前",
      "yahooStationId": "27391",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-08",
      "name": "祇園新橋北",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "AST-09",
      "name": "西原",
      "yahooStationId": "27346",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-10",
      "name": "中筋",
      "yahooStationId": "27335",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-11",
      "name": "古市",
      "yahooStationId": "27398",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-12",
      "name": "大町",
      "yahooStationId": "27223",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-13",
      "name": "毘沙門台",
      "yahooStationId": "27376",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-14",
      "name": "安東",
      "yahooStationId": "27430",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-15",
      "name": "上安",
      "yahooStationId": "27244",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-16",
      "name": "高取",
      "yahooStationId": "27305",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-17",
      "name": "長楽寺",
      "yahooStationId": "27315",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-18",
      "name": "伴",
      "yahooStationId": "27329",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-19",
      "name": "大原",
      "yahooStationId": "27222",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-20",
      "name": "伴中央",
      "yahooStationId": "27330",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-21",
      "name": "大塚",
      "yahooStationId": "27219",
      "inGroupId": "5970",
      "outGroupId": "5971"
    },
    {
      "id": "AST-22",
      "name": "広域公園前",
      "yahooStationId": "27266",
      "inGroupId": "5970",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 56,
    "2": 116,
    "3": 52,
    "4": 66,
    "5": 97,
    "6": 127,
    "7": 1800,
    "8": 1800,
    "9": 115,
    "10": 90,
    "11": 78,
    "12": 138,
    "13": 124,
    "14": 100,
    "15": 82,
    "16": 91,
    "17": 133,
    "18": 114,
    "19": 125,
    "20": 178,
    "21": 94
  }
};
