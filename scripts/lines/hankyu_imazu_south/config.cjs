// 阪急今津線（南線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_imazu_south",
  "name": "阪急今津線（南線）",
  "stationsFilePath": "src/data/lines/hankyu_imazu_south/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_imazu_south/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_imazu_south/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKIS-01",
      "name": "西宮北口",
      "yahooStationId": "26488",
      "inGroupId": null,
      "outGroupId": "4161"
    },
    {
      "id": "HKIS-02",
      "name": "阪神国道",
      "yahooStationId": "26512",
      "inGroupId": "4160",
      "outGroupId": "4161"
    },
    {
      "id": "HKIS-03",
      "name": "今津",
      "yahooStationId": "26284",
      "inGroupId": "4160",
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
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 117,
    "2": 88
  }
};
