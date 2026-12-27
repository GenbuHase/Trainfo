// 南海多奈川線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nankai_tanagawa",
  "name": "南海多奈川線",
  "stationsFilePath": "src/data/lines/nankai_tanagawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nankai_tanagawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/nankai_tanagawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKTN-01",
      "name": "みさき公園",
      "yahooStationId": "26197",
      "inGroupId": null,
      "outGroupId": "3971"
    },
    {
      "id": "NKTN-02",
      "name": "深日町",
      "yahooStationId": "26168",
      "inGroupId": "3970",
      "outGroupId": "3971"
    },
    {
      "id": "NKTN-03",
      "name": "深日港",
      "yahooStationId": "26167",
      "inGroupId": "3970",
      "outGroupId": "3971"
    },
    {
      "id": "NKTN-04",
      "name": "多奈川",
      "yahooStationId": "26029",
      "inGroupId": "3970",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "ラピート": "limited_exp",
    "サザン": "limited_exp",
    "こうや": "limited_exp",
    "りんかん": "limited_exp",
    "泉北ライナー": "limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "空港急行": "airport_exp",
    "急行": "express",
    "区間急行": "section_exp",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 159,
    "2": 89,
    "3": 66
  }
};
