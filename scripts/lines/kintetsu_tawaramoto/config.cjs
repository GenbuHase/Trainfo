// 近鉄田原本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_tawaramoto",
  "name": "近鉄田原本線",
  "stationsFilePath": "src/data/lines/kintetsu_tawaramoto/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_tawaramoto/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_tawaramoto/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KIT-01",
      "name": "新王寺",
      "yahooStationId": "26647",
      "inGroupId": null,
      "outGroupId": "3850"
    },
    {
      "id": "KIT-02",
      "name": "大輪田",
      "yahooStationId": "26611",
      "inGroupId": "3851",
      "outGroupId": "3850"
    },
    {
      "id": "KIT-03",
      "name": "佐味田川",
      "yahooStationId": "26639",
      "inGroupId": "3851",
      "outGroupId": "3850"
    },
    {
      "id": "KIT-04",
      "name": "池部",
      "yahooStationId": "26597",
      "inGroupId": "3851",
      "outGroupId": "3850"
    },
    {
      "id": "KIT-05",
      "name": "箸尾",
      "yahooStationId": "26680",
      "inGroupId": "3851",
      "outGroupId": "3850"
    },
    {
      "id": "KIT-06",
      "name": "但馬",
      "yahooStationId": "26656",
      "inGroupId": "3851",
      "outGroupId": "3850"
    },
    {
      "id": "KIT-07",
      "name": "黒田",
      "yahooStationId": "26632",
      "inGroupId": "3851",
      "outGroupId": "3850"
    },
    {
      "id": "KIT-08",
      "name": "西田原本",
      "yahooStationId": "26672",
      "inGroupId": "3851",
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
    "1": 170,
    "2": 119,
    "3": 106,
    "4": 160,
    "5": 155,
    "6": 99,
    "7": 193
  }
};
