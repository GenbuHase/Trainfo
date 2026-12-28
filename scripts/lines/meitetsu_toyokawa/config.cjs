// 名鉄豊川線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_toyokawa",
  "name": "名鉄豊川線",
  "stationsFilePath": "src/data/lines/meitetsu_toyokawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_toyokawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_toyokawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TK-01",
      "name": "国府",
      "yahooStationId": "24922",
      "inGroupId": null,
      "outGroupId": "3671"
    },
    {
      "id": "TK-02",
      "name": "八幡",
      "yahooStationId": "25233",
      "inGroupId": "3670",
      "outGroupId": "3671"
    },
    {
      "id": "TK-03",
      "name": "諏訪町",
      "yahooStationId": "25005",
      "inGroupId": "3670",
      "outGroupId": "3671"
    },
    {
      "id": "TK-04",
      "name": "稲荷口",
      "yahooStationId": "24811",
      "inGroupId": "3670",
      "outGroupId": "3671"
    },
    {
      "id": "TK-05",
      "name": "豊川稲荷",
      "yahooStationId": "25060",
      "inGroupId": "3670",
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
    "1": 174,
    "2": 131,
    "3": 128,
    "4": 84
  }
};
