// 近鉄湯の山線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_yunoyama",
  "name": "近鉄湯の山線",
  "stationsFilePath": "src/data/lines/kintetsu_yunoyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_yunoyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_yunoyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KKY-01",
      "name": "近鉄四日市",
      "yahooStationId": "25342",
      "inGroupId": null,
      "outGroupId": "3731"
    },
    {
      "id": "KKY-02",
      "name": "中川原",
      "yahooStationId": "25406",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-03",
      "name": "伊勢松本",
      "yahooStationId": "25284",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-04",
      "name": "伊勢川島",
      "yahooStationId": "25276",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-05",
      "name": "高角",
      "yahooStationId": "25383",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-06",
      "name": "桜",
      "yahooStationId": "25358",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-07",
      "name": "菰野",
      "yahooStationId": "25352",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-08",
      "name": "中菰野",
      "yahooStationId": "25407",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-09",
      "name": "大羽根園",
      "yahooStationId": "25311",
      "inGroupId": "3730",
      "outGroupId": "3731"
    },
    {
      "id": "KKY-10",
      "name": "湯の山温泉",
      "yahooStationId": "25466",
      "inGroupId": "3730",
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
    "1": 141,
    "2": 119,
    "3": 216,
    "4": 133,
    "5": 176,
    "6": 234,
    "7": 130,
    "8": 99,
    "9": 177
  }
};
