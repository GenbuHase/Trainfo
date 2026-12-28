// 名鉄豊田線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_toyota",
  "name": "名鉄豊田線",
  "stationsFilePath": "src/data/lines/meitetsu_toyota/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_toyota/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_toyota/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TT-01",
      "name": "赤池",
      "yahooStationId": "24785",
      "inGroupId": null,
      "outGroupId": "3621"
    },
    {
      "id": "TT-02",
      "name": "日進",
      "yahooStationId": "25085",
      "inGroupId": "3620",
      "outGroupId": "3621"
    },
    {
      "id": "TT-03",
      "name": "米野木",
      "yahooStationId": "24940",
      "inGroupId": "3620",
      "outGroupId": "3621"
    },
    {
      "id": "TT-04",
      "name": "黒笹",
      "yahooStationId": "24918",
      "inGroupId": "3620",
      "outGroupId": "3621"
    },
    {
      "id": "TT-05",
      "name": "三好ヶ丘",
      "yahooStationId": "25207",
      "inGroupId": "3620",
      "outGroupId": "3621"
    },
    {
      "id": "TT-06",
      "name": "浄水",
      "yahooStationId": "24996",
      "inGroupId": "3620",
      "outGroupId": "3621"
    },
    {
      "id": "TT-07",
      "name": "上豊田",
      "yahooStationId": "24884",
      "inGroupId": "3620",
      "outGroupId": "3621"
    },
    {
      "id": "TT-08",
      "name": "梅坪",
      "yahooStationId": "24830",
      "inGroupId": "3620",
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
    "1": 196,
    "2": 134,
    "3": 165,
    "4": 136,
    "5": 178,
    "6": 128,
    "7": 147
  }
};
