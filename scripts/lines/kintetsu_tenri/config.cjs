// 近鉄天理線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_tenri",
  "name": "近鉄天理線",
  "stationsFilePath": "src/data/lines/kintetsu_tenri/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_tenri/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_tenri/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KHT-01",
      "name": "平端",
      "yahooStationId": "26685",
      "inGroupId": null,
      "outGroupId": "3841"
    },
    {
      "id": "KHT-02",
      "name": "二階堂",
      "yahooStationId": "26671",
      "inGroupId": "3840",
      "outGroupId": "3841"
    },
    {
      "id": "KHT-03",
      "name": "前栽",
      "yahooStationId": "26651",
      "inGroupId": "3840",
      "outGroupId": "3841"
    },
    {
      "id": "KHT-04",
      "name": "天理",
      "yahooStationId": "26664",
      "inGroupId": "3840",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 125,
    "2": 176,
    "3": 122
  }
};
