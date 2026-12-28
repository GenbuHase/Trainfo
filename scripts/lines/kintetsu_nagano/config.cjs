// 近鉄長野線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kintetsu_nagano",
  "name": "近鉄長野線",
  "stationsFilePath": "src/data/lines/kintetsu_nagano/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kintetsu_nagano/stationTimetables.json",
    "globalTimetable": "src/data/lines/kintetsu_nagano/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KON-01",
      "name": "古市",
      "yahooStationId": "26174",
      "inGroupId": null,
      "outGroupId": "3881"
    },
    {
      "id": "KON-02",
      "name": "喜志",
      "yahooStationId": "25903",
      "inGroupId": "3880",
      "outGroupId": "3881"
    },
    {
      "id": "KON-03",
      "name": "富田林",
      "yahooStationId": "26078",
      "inGroupId": "3880",
      "outGroupId": "3881"
    },
    {
      "id": "KON-04",
      "name": "富田林西口",
      "yahooStationId": "26079",
      "inGroupId": "3880",
      "outGroupId": "3881"
    },
    {
      "id": "KON-05",
      "name": "川西",
      "yahooStationId": "25890",
      "inGroupId": "3880",
      "outGroupId": "3881"
    },
    {
      "id": "KON-06",
      "name": "滝谷不動",
      "yahooStationId": "26026",
      "inGroupId": "3880",
      "outGroupId": "3881"
    },
    {
      "id": "KON-07",
      "name": "汐ノ宮",
      "yahooStationId": "25962",
      "inGroupId": "3880",
      "outGroupId": "3881"
    },
    {
      "id": "KON-08",
      "name": "河内長野",
      "yahooStationId": "25885",
      "inGroupId": "3880",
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
    "1": 297,
    "2": 191,
    "3": 70,
    "4": 111,
    "5": 127,
    "6": 159,
    "7": 166
  }
};
