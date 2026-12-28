// 名鉄広見線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_hiromi",
  "name": "名鉄広見線",
  "stationsFilePath": "src/data/lines/meitetsu_hiromi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_hiromi/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_hiromi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HM-01",
      "name": "犬山",
      "yahooStationId": "24812",
      "inGroupId": null,
      "outGroupId": "3541"
    },
    {
      "id": "HM-02",
      "name": "富岡前",
      "yahooStationId": "25056",
      "inGroupId": null,
      "outGroupId": "3541"
    },
    {
      "id": "HM-03",
      "name": "善師野",
      "yahooStationId": "25011",
      "inGroupId": null,
      "outGroupId": "3541"
    },
    {
      "id": "HM-04",
      "name": "西可児",
      "yahooStationId": "24526",
      "inGroupId": null,
      "outGroupId": "3541"
    },
    {
      "id": "HM-05",
      "name": "可児川",
      "yahooStationId": "24404",
      "inGroupId": null,
      "outGroupId": "3541"
    },
    {
      "id": "HM-06",
      "name": "日本ライン今渡",
      "yahooStationId": "24530",
      "inGroupId": null,
      "outGroupId": "3541"
    },
    {
      "id": "HM-07",
      "name": "新可児",
      "yahooStationId": "24466",
      "inGroupId": "3540",
      "outGroupId": "3551"
    },
    {
      "id": "HM-08",
      "name": "明智",
      "yahooStationId": "24366",
      "inGroupId": "3550",
      "outGroupId": null
    },
    {
      "id": "HM-09",
      "name": "顔戸",
      "yahooStationId": "24448",
      "inGroupId": "3550",
      "outGroupId": null
    },
    {
      "id": "HM-10",
      "name": "御嵩口",
      "yahooStationId": "24580",
      "inGroupId": "3550",
      "outGroupId": null
    },
    {
      "id": "HM-11",
      "name": "御嵩",
      "yahooStationId": "24579",
      "inGroupId": "3550",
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
    "1": 115,
    "2": 148,
    "3": 229,
    "4": 128,
    "5": 166,
    "6": 148,
    "7": 217,
    "8": 125,
    "9": 120,
    "10": 62
  }
};
