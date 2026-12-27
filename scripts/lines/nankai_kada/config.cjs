// 南海加太線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nankai_kada",
  "name": "南海加太線",
  "stationsFilePath": "src/data/lines/nankai_kada/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nankai_kada/stationTimetables.json",
    "globalTimetable": "src/data/lines/nankai_kada/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NKKD-01",
      "name": "紀ノ川",
      "yahooStationId": "26764",
      "inGroupId": null,
      "outGroupId": "3981"
    },
    {
      "id": "NKKD-02",
      "name": "東松江",
      "yahooStationId": "26823",
      "inGroupId": "3980",
      "outGroupId": "3981"
    },
    {
      "id": "NKKD-03",
      "name": "中松江",
      "yahooStationId": "26809",
      "inGroupId": "3980",
      "outGroupId": "3981"
    },
    {
      "id": "NKKD-04",
      "name": "八幡前",
      "yahooStationId": "26820",
      "inGroupId": "3980",
      "outGroupId": "3981"
    },
    {
      "id": "NKKD-05",
      "name": "西ノ庄",
      "yahooStationId": "26815",
      "inGroupId": "3980",
      "outGroupId": "3981"
    },
    {
      "id": "NKKD-06",
      "name": "二里ヶ浜",
      "yahooStationId": "26818",
      "inGroupId": "3980",
      "outGroupId": "3981"
    },
    {
      "id": "NKKD-07",
      "name": "磯ノ浦",
      "yahooStationId": "26718",
      "inGroupId": "3980",
      "outGroupId": "3981"
    },
    {
      "id": "NKKD-08",
      "name": "加太",
      "yahooStationId": "26732",
      "inGroupId": "3980",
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
    "1": 254,
    "2": 92,
    "3": 131,
    "4": 128,
    "5": 84,
    "6": 112,
    "7": 222
  }
};
