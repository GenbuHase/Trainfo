// 近鉄鈴鹿線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_suzuka",
  "name": "近鉄鈴鹿線",
  "stationsFilePath": "src/data/lines/kintetsu_suzuka/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_suzuka/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_suzuka/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KLS-01",
      "name": "伊勢若松",
      "yahooStationId": "25286",
      "inGroupId": null,
      "outGroupId": "3741"
    },
    {
      "id": "KLS-02",
      "name": "柳",
      "yahooStationId": "25463",
      "inGroupId": "3740",
      "outGroupId": "3741"
    },
    {
      "id": "KLS-03",
      "name": "鈴鹿市",
      "yahooStationId": "25377",
      "inGroupId": "3740",
      "outGroupId": "3741"
    },
    {
      "id": "KLS-04",
      "name": "三日市",
      "yahooStationId": "25449",
      "inGroupId": "3740",
      "outGroupId": "3741"
    },
    {
      "id": "KLS-05",
      "name": "平田町",
      "yahooStationId": "25435",
      "inGroupId": "3740",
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
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 176,
    "2": 168,
    "3": 175,
    "4": 176
  }
};
