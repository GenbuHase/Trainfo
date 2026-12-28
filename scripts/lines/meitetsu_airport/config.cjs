// 名鉄空港線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_airport",
  "name": "名鉄空港線",
  "stationsFilePath": "src/data/lines/meitetsu_airport/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_airport/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_airport/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TAA-01",
      "name": "常滑",
      "yahooStationId": "25053",
      "inGroupId": null,
      "outGroupId": "3591"
    },
    {
      "id": "TAA-02",
      "name": "りんくう常滑",
      "yahooStationId": "29528",
      "inGroupId": "3590",
      "outGroupId": "3591"
    },
    {
      "id": "TAA-03",
      "name": "中部国際空港",
      "yahooStationId": null,
      "inGroupId": null,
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
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 111,
    "2": 177
  }
};
