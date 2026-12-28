// 近鉄道明寺線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_domyoji",
  "name": "近鉄道明寺線",
  "stationsFilePath": "src/data/lines/kintetsu_domyoji/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_domyoji/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_domyoji/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KND-01",
      "name": "道明寺",
      "yahooStationId": "26082",
      "inGroupId": null,
      "outGroupId": "3871"
    },
    {
      "id": "KND-02",
      "name": "柏原南口",
      "yahooStationId": "25869",
      "inGroupId": "3870",
      "outGroupId": "3871"
    },
    {
      "id": "KND-03",
      "name": "柏原",
      "yahooStationId": "25868",
      "inGroupId": "3870",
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
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 167,
    "2": 79
  }
};
