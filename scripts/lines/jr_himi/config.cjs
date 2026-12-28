// JR氷見線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_himi",
  "name": "JR氷見線",
  "stationsFilePath": "src/data/lines/jr_himi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_himi/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_himi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRHM-01",
      "name": "高岡",
      "yahooStationId": "24698",
      "inGroupId": null,
      "outGroupId": "1531"
    },
    {
      "id": "JRHM-02",
      "name": "越中中川",
      "yahooStationId": "24636",
      "inGroupId": "1530",
      "outGroupId": "1531"
    },
    {
      "id": "JRHM-03",
      "name": "能町",
      "yahooStationId": "24743",
      "inGroupId": "1530",
      "outGroupId": "1531"
    },
    {
      "id": "JRHM-04",
      "name": "伏木",
      "yahooStationId": "24764",
      "inGroupId": "1530",
      "outGroupId": "1531"
    },
    {
      "id": "JRHM-05",
      "name": "越中国分",
      "yahooStationId": "24633",
      "inGroupId": "1530",
      "outGroupId": "1531"
    },
    {
      "id": "JRHM-06",
      "name": "雨晴",
      "yahooStationId": "24617",
      "inGroupId": "1530",
      "outGroupId": "1531"
    },
    {
      "id": "JRHM-07",
      "name": "島尾",
      "yahooStationId": "24685",
      "inGroupId": "1530",
      "outGroupId": "1531"
    },
    {
      "id": "JRHM-08",
      "name": "氷見",
      "yahooStationId": "24759",
      "inGroupId": "1530",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 144,
    "2": 216,
    "3": 268,
    "4": 155,
    "5": 163,
    "6": 229,
    "7": 268
  }
};
