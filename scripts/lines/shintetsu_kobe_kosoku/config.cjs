// 神戸電鉄神戸高速線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "shintetsu_kobe_kosoku",
  "name": "神戸電鉄神戸高速線",
  "stationsFilePath": "src/data/lines/shintetsu_kobe_kosoku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/shintetsu_kobe_kosoku/stationTimetables.json",
    "globalTimetable": "src/data/lines/shintetsu_kobe_kosoku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBK2-01",
      "name": "新開地",
      "yahooStationId": "26399",
      "inGroupId": null,
      "outGroupId": "5751"
    },
    {
      "id": "KBK2-02",
      "name": "湊川",
      "yahooStationId": "26563",
      "inGroupId": "5770",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "準急": "semi_exp",
    "急行": "express",
    "特快速": "special_rapid",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 66
  }
};
