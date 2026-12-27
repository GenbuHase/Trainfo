// 近鉄けいはんな線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_keihanna",
  "name": "近鉄けいはんな線",
  "stationsFilePath": "src/data/lines/kintetsu_keihanna/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_keihanna/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_keihanna/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KCK-01",
      "name": "長田",
      "yahooStationId": "26093",
      "inGroupId": null,
      "outGroupId": "3811"
    },
    {
      "id": "KCK-02",
      "name": "荒本",
      "yahooStationId": "25814",
      "inGroupId": "3810",
      "outGroupId": "3811"
    },
    {
      "id": "KCK-03",
      "name": "吉田",
      "yahooStationId": "26234",
      "inGroupId": "3810",
      "outGroupId": "3811"
    },
    {
      "id": "KCK-04",
      "name": "新石切",
      "yahooStationId": "25976",
      "inGroupId": "3810",
      "outGroupId": "3811"
    },
    {
      "id": "KCK-05",
      "name": "生駒",
      "yahooStationId": "26598",
      "inGroupId": "3810",
      "outGroupId": "3811"
    },
    {
      "id": "KCK-06",
      "name": "白庭台",
      "yahooStationId": "29560",
      "inGroupId": "3810",
      "outGroupId": "3811"
    },
    {
      "id": "KCK-07",
      "name": "学研北生駒",
      "yahooStationId": "29561",
      "inGroupId": "3810",
      "outGroupId": "3811"
    },
    {
      "id": "KCK-08",
      "name": "学研奈良登美ヶ丘",
      "yahooStationId": "29562",
      "inGroupId": "3810",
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
    "1": 103,
    "2": 128,
    "3": 126,
    "4": 361,
    "5": 244,
    "6": 70,
    "7": 189
  }
};
