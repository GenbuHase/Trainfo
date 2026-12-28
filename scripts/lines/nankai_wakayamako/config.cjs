// 南海和歌山港線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nankai_wakayamako",
  "name": "南海和歌山港線",
  "stationsFilePath": "src/data/lines/nankai_wakayamako/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nankai_wakayamako/stationTimetables.json",
    "globalTimetable": "src/data/lines/nankai_wakayamako/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKWP-01",
      "name": "和歌山市",
      "yahooStationId": "26841",
      "inGroupId": null,
      "outGroupId": "3991"
    },
    {
      "id": "NKWP-02",
      "name": "和歌山港",
      "yahooStationId": "26840",
      "inGroupId": "3990",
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
    "1": 283
  }
};
