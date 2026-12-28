// 四日市あすなろう鉄道内部線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "asunarou_utsube",
  "name": "四日市あすなろう鉄道内部線",
  "stationsFilePath": "src/data/lines/asunarou_utsube/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/asunarou_utsube/stationTimetables.json",
    "globalTimetable": "src/data/lines/asunarou_utsube/globalTimetable.json"
  },
  "stations": [
    {
      "id": "YAU-01",
      "name": "あすなろう四日市",
      "yahooStationId": "29753",
      "inGroupId": null,
      "outGroupId": "7921"
    },
    {
      "id": "YAU-02",
      "name": "赤堀",
      "yahooStationId": "25245",
      "inGroupId": "7920",
      "outGroupId": "7921"
    },
    {
      "id": "YAU-03",
      "name": "日永",
      "yahooStationId": "25434",
      "inGroupId": "7920",
      "outGroupId": "7921"
    },
    {
      "id": "YAU-04",
      "name": "南日永",
      "yahooStationId": "25455",
      "inGroupId": "7920",
      "outGroupId": "7921"
    },
    {
      "id": "YAU-05",
      "name": "泊",
      "yahooStationId": "25401",
      "inGroupId": "7920",
      "outGroupId": "7921"
    },
    {
      "id": "YAU-06",
      "name": "追分",
      "yahooStationId": "25303",
      "inGroupId": "7920",
      "outGroupId": "7921"
    },
    {
      "id": "YAU-07",
      "name": "小古曽",
      "yahooStationId": "25314",
      "inGroupId": "7920",
      "outGroupId": "7921"
    },
    {
      "id": "YAU-08",
      "name": "内部",
      "yahooStationId": "25297",
      "inGroupId": "7920",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 149,
    "2": 118,
    "3": 114,
    "4": 172,
    "5": 114,
    "6": 116,
    "7": 102
  }
};
