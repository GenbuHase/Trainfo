// 阪急今津線（北線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_imazu_north",
  "name": "阪急今津線（北線）",
  "stationsFilePath": "src/data/lines/hankyu_imazu_north/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_imazu_north/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_imazu_north/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKIN-01",
      "name": "宝塚",
      "yahooStationId": "26427",
      "inGroupId": null,
      "outGroupId": "4151"
    },
    {
      "id": "HKIN-02",
      "name": "宝塚南口",
      "yahooStationId": "26428",
      "inGroupId": "4150",
      "outGroupId": "4151"
    },
    {
      "id": "HKIN-03",
      "name": "逆瀬川",
      "yahooStationId": "26367",
      "inGroupId": "4150",
      "outGroupId": "4151"
    },
    {
      "id": "HKIN-04",
      "name": "小林",
      "yahooStationId": "26312",
      "inGroupId": "4150",
      "outGroupId": "4151"
    },
    {
      "id": "HKIN-05",
      "name": "仁川",
      "yahooStationId": "26476",
      "inGroupId": "4150",
      "outGroupId": "4151"
    },
    {
      "id": "HKIN-06",
      "name": "甲東園",
      "yahooStationId": "26355",
      "inGroupId": "4150",
      "outGroupId": "4151"
    },
    {
      "id": "HKIN-07",
      "name": "門戸厄神",
      "yahooStationId": "26576",
      "inGroupId": "4150",
      "outGroupId": "4151"
    },
    {
      "id": "HKIN-08",
      "name": "西宮北口",
      "yahooStationId": "26488",
      "inGroupId": "4150",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "通勤特急": "commuter_limited_exp",
    "特急": "limited_exp",
    "快速特急": "limited_exp",
    "準特急": "semi_limited_exp",
    "通勤急行": "commuter_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 94,
    "2": 87,
    "3": 97,
    "4": 149,
    "5": 94,
    "6": 103,
    "7": 122
  }
};
