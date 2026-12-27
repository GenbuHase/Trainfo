// 阪急神戸高速線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_kobe_kosoku",
  "name": "阪急神戸高速線",
  "stationsFilePath": "src/data/lines/hankyu_kobe_kosoku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_kobe_kosoku/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_kobe_kosoku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKKK-01",
      "name": "神戸三宮",
      "yahooStationId": "29721",
      "inGroupId": null,
      "outGroupId": "5760"
    },
    {
      "id": "HKKK-02",
      "name": "花隈",
      "yahooStationId": "26501",
      "inGroupId": "5761",
      "outGroupId": "5760"
    },
    {
      "id": "HKKK-03",
      "name": "高速神戸",
      "yahooStationId": "26352",
      "inGroupId": "5761",
      "outGroupId": null
    },
    {
      "id": "HKKK-04",
      "name": "新開地",
      "yahooStationId": "26399",
      "inGroupId": null,
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "通勤特急": "commuter_limited_exp",
    "特急": "limited_exp",
    "快速特急": "limited_exp",
    "準特急": "semi_limited_exp",
    "通勤急行": "commuter_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 8,
  "baseSectionSeconds": {
    "1": 102,
    "2": 79,
    "3": 45
  }
};
