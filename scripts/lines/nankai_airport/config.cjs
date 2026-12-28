// 南海空港線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nankai_airport",
  "name": "南海空港線",
  "stationsFilePath": "src/data/lines/nankai_airport/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nankai_airport/stationTimetables.json",
    "globalTimetable": "src/data/lines/nankai_airport/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKA-01",
      "name": "泉佐野",
      "yahooStationId": "25828",
      "inGroupId": null,
      "outGroupId": "4001"
    },
    {
      "id": "NKA-02",
      "name": "りんくうタウン",
      "yahooStationId": "26240",
      "inGroupId": "4000",
      "outGroupId": "4001"
    },
    {
      "id": "NKA-03",
      "name": "関西空港",
      "yahooStationId": "25891",
      "inGroupId": "4000",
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
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 123,
    "2": 388
  }
};
