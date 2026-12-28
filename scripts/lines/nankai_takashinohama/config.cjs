// 南海高師浜線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nankai_takashinohama",
  "name": "南海高師浜線",
  "stationsFilePath": "src/data/lines/nankai_takashinohama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nankai_takashinohama/stationTimetables.json",
    "globalTimetable": "src/data/lines/nankai_takashinohama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKTK-01",
      "name": "羽衣",
      "yahooStationId": "26125",
      "inGroupId": null,
      "outGroupId": "3961"
    },
    {
      "id": "NKTK-02",
      "name": "伽羅橋",
      "yahooStationId": "25897",
      "inGroupId": "3960",
      "outGroupId": "3961"
    },
    {
      "id": "NKTK-03",
      "name": "高師浜",
      "yahooStationId": "26016",
      "inGroupId": "3960",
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
    "1": 102,
    "2": 76
  }
};
