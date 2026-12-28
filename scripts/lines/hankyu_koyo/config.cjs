// 阪急甲陽線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_koyo",
  "name": "阪急甲陽線",
  "stationsFilePath": "src/data/lines/hankyu_koyo/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_koyo/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_koyo/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKKY-01",
      "name": "夙川",
      "yahooStationId": "26386",
      "inGroupId": null,
      "outGroupId": "4171"
    },
    {
      "id": "HKKY-02",
      "name": "苦楽園口",
      "yahooStationId": "26345",
      "inGroupId": "4170",
      "outGroupId": "4171"
    },
    {
      "id": "HKKY-03",
      "name": "甲陽園",
      "yahooStationId": "26358",
      "inGroupId": "4170",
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
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 109,
    "2": 137
  }
};
