// 四日市あすなろう鉄道八王子線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "asunarou_hachioji",
  "name": "四日市あすなろう鉄道八王子線",
  "stationsFilePath": "src/data/lines/asunarou_hachioji/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/asunarou_hachioji/stationTimetables.json",
    "globalTimetable": "src/data/lines/asunarou_hachioji/globalTimetable.json"
  },
  "stations": [
    {
      "id": "YAH-01",
      "name": "日永",
      "yahooStationId": "25434",
      "inGroupId": null,
      "outGroupId": "7931"
    },
    {
      "id": "YAH-02",
      "name": "西日野",
      "yahooStationId": "25422",
      "inGroupId": "7930",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 197
  }
};
