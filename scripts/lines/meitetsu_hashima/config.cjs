// 名鉄羽島線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_hashima",
  "name": "名鉄羽島線",
  "stationsFilePath": "src/data/lines/meitetsu_hashima/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_hashima/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_hashima/globalTimetable.json"
  },
  "stations": [
    {
      "id": "THH-01",
      "name": "江吉良",
      "yahooStationId": "24386",
      "inGroupId": null,
      "outGroupId": "3471"
    },
    {
      "id": "THH-02",
      "name": "新羽島",
      "yahooStationId": "24473",
      "inGroupId": "3470",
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
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 98
  }
};
