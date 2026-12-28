// 阪神武庫川線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hanshin_mukogawa",
  "name": "阪神武庫川線",
  "stationsFilePath": "src/data/lines/hanshin_mukogawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hanshin_mukogawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/hanshin_mukogawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HSM-01",
      "name": "武庫川",
      "yahooStationId": "26569",
      "inGroupId": null,
      "outGroupId": "4251"
    },
    {
      "id": "HSM-02",
      "name": "東鳴尾",
      "yahooStationId": "26520",
      "inGroupId": "4250",
      "outGroupId": "4251"
    },
    {
      "id": "HSM-03",
      "name": "洲先",
      "yahooStationId": "26407",
      "inGroupId": "4250",
      "outGroupId": "4251"
    },
    {
      "id": "HSM-04",
      "name": "武庫川団地前",
      "yahooStationId": "26570",
      "inGroupId": "4250",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "直通特急": "direct_limited_exp",
    "区間特急": "section_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "区間急行": "section_exp",
    "急行": "express",
    "準急": "section_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 98,
    "2": 66,
    "3": 80
  }
};
