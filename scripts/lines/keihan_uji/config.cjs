// 京阪宇治線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "keihan_uji",
  "name": "京阪宇治線",
  "stationsFilePath": "src/data/lines/keihan_uji/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/keihan_uji/stationTimetables.json",
    "globalTimetable": "src/data/lines/keihan_uji/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KHU-01",
      "name": "中書島",
      "yahooStationId": "25713",
      "inGroupId": null,
      "outGroupId": "4081"
    },
    {
      "id": "KHU-02",
      "name": "観月橋",
      "yahooStationId": "25636",
      "inGroupId": "4080",
      "outGroupId": "4081"
    },
    {
      "id": "KHU-03",
      "name": "桃山南口",
      "yahooStationId": "25781",
      "inGroupId": "4080",
      "outGroupId": "4081"
    },
    {
      "id": "KHU-04",
      "name": "六地蔵",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "KHU-05",
      "name": "木幡",
      "yahooStationId": "25668",
      "inGroupId": "4080",
      "outGroupId": "4081"
    },
    {
      "id": "KHU-06",
      "name": "黄檗",
      "yahooStationId": "25609",
      "inGroupId": "4080",
      "outGroupId": "4081"
    },
    {
      "id": "KHU-07",
      "name": "三室戸",
      "yahooStationId": "25771",
      "inGroupId": "4080",
      "outGroupId": "4081"
    },
    {
      "id": "KHU-08",
      "name": "宇治",
      "yahooStationId": "25602",
      "inGroupId": "4080",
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
    "2": 139,
    "3": 96,
    "4": 82,
    "5": 141,
    "6": 164,
    "7": 61
  }
};
