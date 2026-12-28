// 京阪交野線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "keihan_katano",
  "name": "京阪交野線",
  "stationsFilePath": "src/data/lines/keihan_katano/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/keihan_katano/stationTimetables.json",
    "globalTimetable": "src/data/lines/keihan_katano/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KHK-01",
      "name": "枚方市",
      "yahooStationId": "26156",
      "inGroupId": null,
      "outGroupId": "4071"
    },
    {
      "id": "KHK-02",
      "name": "宮之阪",
      "yahooStationId": "26214",
      "inGroupId": "4070",
      "outGroupId": "4071"
    },
    {
      "id": "KHK-03",
      "name": "星ヶ丘",
      "yahooStationId": "26178",
      "inGroupId": "4070",
      "outGroupId": "4071"
    },
    {
      "id": "KHK-04",
      "name": "村野",
      "yahooStationId": "26215",
      "inGroupId": "4070",
      "outGroupId": "4071"
    },
    {
      "id": "KHK-05",
      "name": "郡津",
      "yahooStationId": "25930",
      "inGroupId": "4070",
      "outGroupId": "4071"
    },
    {
      "id": "KHK-06",
      "name": "交野市",
      "yahooStationId": "25871",
      "inGroupId": "4070",
      "outGroupId": "4071"
    },
    {
      "id": "KHK-07",
      "name": "河内森",
      "yahooStationId": "25888",
      "inGroupId": "4070",
      "outGroupId": "4071"
    },
    {
      "id": "KHK-08",
      "name": "私市",
      "yahooStationId": "25902",
      "inGroupId": "4070",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "快速特急": "rapid_limited_exp",
    "洛楽": "rapid_limited_exp",
    "ライナー": "limited_exp",
    "特急": "limited_exp",
    "通勤快急": "commuter_rapid_exp",
    "快速急行": "rapid_exp",
    "深夜急行": "midnight_exp",
    "急行": "express",
    "通勤準急": "semi_exp",
    "準急": "semi_exp",
    "区間急行": "section_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 87,
    "2": 85,
    "3": 84,
    "4": 101,
    "5": 104,
    "6": 162,
    "7": 81
  }
};
