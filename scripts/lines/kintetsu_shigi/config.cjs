// 近鉄信貴線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_shigi",
  "name": "近鉄信貴線",
  "stationsFilePath": "src/data/lines/kintetsu_shigi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_shigi/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_shigi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KJS-01",
      "name": "河内山本",
      "yahooStationId": "25889",
      "inGroupId": null,
      "outGroupId": "3711"
    },
    {
      "id": "KJS-02",
      "name": "服部川",
      "yahooStationId": "26120",
      "inGroupId": "3710",
      "outGroupId": "3711"
    },
    {
      "id": "KJS-03",
      "name": "信貴山口",
      "yahooStationId": "25965",
      "inGroupId": "3710",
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
    "1": 216,
    "2": 92
  }
};
