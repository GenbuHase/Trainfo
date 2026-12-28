// 南海泉北線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nankai_semboku",
  "name": "南海泉北線",
  "stationsFilePath": "src/data/lines/nankai_semboku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nankai_semboku/stationTimetables.json",
    "globalTimetable": "src/data/lines/nankai_semboku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKSB-01",
      "name": "中百舌鳥",
      "yahooStationId": "26087",
      "inGroupId": null,
      "outGroupId": "8811"
    },
    {
      "id": "NKSB-02",
      "name": "深井",
      "yahooStationId": "26162",
      "inGroupId": "8810",
      "outGroupId": "8811"
    },
    {
      "id": "NKSB-03",
      "name": "泉ケ丘",
      "yahooStationId": "25827",
      "inGroupId": "8810",
      "outGroupId": "8811"
    },
    {
      "id": "NKSB-04",
      "name": "栂・美木多",
      "yahooStationId": "26071",
      "inGroupId": "8810",
      "outGroupId": "8811"
    },
    {
      "id": "NKSB-05",
      "name": "光明池",
      "yahooStationId": "25933",
      "inGroupId": "8810",
      "outGroupId": "8811"
    },
    {
      "id": "NKSB-06",
      "name": "和泉中央",
      "yahooStationId": "29039",
      "inGroupId": "8810",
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
    "1": 208,
    "2": 267,
    "3": 172,
    "4": 137,
    "5": 167
  }
};
