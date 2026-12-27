// 近鉄御所線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_gose",
  "name": "近鉄御所線",
  "stationsFilePath": "src/data/lines/kintetsu_gose/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_gose/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_gose/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KPG-01",
      "name": "尺土",
      "yahooStationId": "26642",
      "inGroupId": null,
      "outGroupId": "3891"
    },
    {
      "id": "KPG-02",
      "name": "近鉄新庄",
      "yahooStationId": "26627",
      "inGroupId": "3890",
      "outGroupId": "3891"
    },
    {
      "id": "KPG-03",
      "name": "忍海",
      "yahooStationId": "26613",
      "inGroupId": "3890",
      "outGroupId": "3891"
    },
    {
      "id": "KPG-04",
      "name": "近鉄御所",
      "yahooStationId": "26625",
      "inGroupId": "3890",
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
    "1": 226,
    "2": 159,
    "3": 142
  }
};
