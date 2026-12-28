// IRいしかわ鉄道線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ir_ishikawa",
  "name": "IRいしかわ鉄道線",
  "stationsFilePath": "src/data/lines/ir_ishikawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ir_ishikawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/ir_ishikawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "IRI-01",
      "name": "大聖寺",
      "yahooStationId": "23703",
      "inGroupId": null,
      "outGroupId": "7891"
    },
    {
      "id": "IRI-02",
      "name": "加賀温泉",
      "yahooStationId": "23676",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-03",
      "name": "動橋",
      "yahooStationId": "23661",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-04",
      "name": "粟津",
      "yahooStationId": "23657",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-05",
      "name": "小松",
      "yahooStationId": "23690",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-06",
      "name": "明峰",
      "yahooStationId": "23751",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-07",
      "name": "能美根上",
      "yahooStationId": "23708",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-08",
      "name": "小舞子",
      "yahooStationId": "23689",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-09",
      "name": "美川",
      "yahooStationId": "23746",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-10",
      "name": "加賀笠間",
      "yahooStationId": "23677",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-11",
      "name": "西松任",
      "yahooStationId": "29995",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-12",
      "name": "松任",
      "yahooStationId": "23742",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-13",
      "name": "野々市",
      "yahooStationId": "23727",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-14",
      "name": "西金沢",
      "yahooStationId": "23717",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-15",
      "name": "金沢",
      "yahooStationId": "23680",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-16",
      "name": "東金沢",
      "yahooStationId": "23734",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-17",
      "name": "森本",
      "yahooStationId": "23753",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-18",
      "name": "津幡",
      "yahooStationId": "23706",
      "inGroupId": "7890",
      "outGroupId": "7891"
    },
    {
      "id": "IRI-19",
      "name": "倶利伽羅",
      "yahooStationId": "23686",
      "inGroupId": "7890",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid",
    "能登かがり火": "limited_exp",
    "あいの風ライナー": "rapid",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 221,
    "2": 177,
    "3": 264,
    "4": 309,
    "5": 163,
    "6": 176,
    "7": 171,
    "8": 115,
    "9": 226,
    "10": 146,
    "11": 115,
    "12": 192,
    "13": 144,
    "14": 210,
    "15": 153,
    "16": 163,
    "17": 338,
    "18": 151
  }
};
