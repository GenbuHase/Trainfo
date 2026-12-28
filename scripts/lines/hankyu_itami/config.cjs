// 阪急伊丹線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_itami",
  "name": "阪急伊丹線",
  "stationsFilePath": "src/data/lines/hankyu_itami/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_itami/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_itami/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKIT-01",
      "name": "塚口",
      "yahooStationId": "26450",
      "inGroupId": null,
      "outGroupId": "4141"
    },
    {
      "id": "HKIT-02",
      "name": "稲野",
      "yahooStationId": "26282",
      "inGroupId": "4140",
      "outGroupId": "4141"
    },
    {
      "id": "HKIT-03",
      "name": "新伊丹",
      "yahooStationId": "26398",
      "inGroupId": "4140",
      "outGroupId": "4141"
    },
    {
      "id": "HKIT-04",
      "name": "伊丹",
      "yahooStationId": "26275",
      "inGroupId": "4140",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 139,
    "2": 99,
    "3": 96
  }
};
