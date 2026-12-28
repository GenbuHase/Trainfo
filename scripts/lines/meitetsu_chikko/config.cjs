// 名鉄築港線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_chikko",
  "name": "名鉄築港線",
  "stationsFilePath": "src/data/lines/meitetsu_chikko/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_chikko/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_chikko/globalTimetable.json"
  },
  "stations": [
    {
      "id": "CH-01",
      "name": "大江",
      "yahooStationId": "24840",
      "inGroupId": null,
      "outGroupId": "3571"
    },
    {
      "id": "CH-02",
      "name": "東名古屋港",
      "yahooStationId": "25116",
      "inGroupId": "3570",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "ミュースカイ": "mu_sky",
    "快速特急": "rapid_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 110
  }
};
