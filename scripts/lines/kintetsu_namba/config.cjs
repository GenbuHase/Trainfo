// 近鉄難波線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_namba",
  "name": "近鉄難波線",
  "stationsFilePath": "src/data/lines/kintetsu_namba/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_namba/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_namba/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KNA-01",
      "name": "大阪難波",
      "yahooStationId": "25921",
      "inGroupId": null,
      "outGroupId": "3700"
    },
    {
      "id": "KNA-02",
      "name": "近鉄日本橋",
      "yahooStationId": "25922",
      "inGroupId": "3701",
      "outGroupId": "3700"
    },
    {
      "id": "KNA-03",
      "name": "大阪上本町",
      "yahooStationId": "25846",
      "inGroupId": "3701",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "特急": "limited_exp",
    "しまかぜ": "limited_exp",
    "ひのとり": "limited_exp",
    "アーバンライナー": "limited_exp",
    "青の交響曲": "limited_exp",
    "あをによし": "limited_exp",
    "伊勢志摩ライナー": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "区間急行": "section_exp",
    "準急": "semi_exp",
    "区間準急": "section_semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 67,
    "2": 103
  }
};
