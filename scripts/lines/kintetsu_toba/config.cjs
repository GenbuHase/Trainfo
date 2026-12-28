// 近鉄鳥羽線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_toba",
  "name": "近鉄鳥羽線",
  "stationsFilePath": "src/data/lines/kintetsu_toba/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_toba/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_toba/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KMT-01",
      "name": "宇治山田",
      "yahooStationId": "25296",
      "inGroupId": null,
      "outGroupId": "3761"
    },
    {
      "id": "KMT-02",
      "name": "五十鈴川",
      "yahooStationId": "25267",
      "inGroupId": "3760",
      "outGroupId": "3761"
    },
    {
      "id": "KMT-03",
      "name": "朝熊",
      "yahooStationId": "25252",
      "inGroupId": "3760",
      "outGroupId": "3761"
    },
    {
      "id": "KMT-04",
      "name": "池の浦",
      "yahooStationId": "25264",
      "inGroupId": "3760",
      "outGroupId": "3761"
    },
    {
      "id": "KMT-05",
      "name": "鳥羽",
      "yahooStationId": "25400",
      "inGroupId": "3760",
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
    "1": 128,
    "2": 189,
    "3": 347,
    "4": 161
  }
};
