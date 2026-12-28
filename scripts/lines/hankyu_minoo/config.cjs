// 阪急箕面線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_minoo",
  "name": "阪急箕面線",
  "stationsFilePath": "src/data/lines/hankyu_minoo/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_minoo/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_minoo/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKMN-01",
      "name": "石橋阪大前",
      "yahooStationId": "25824",
      "inGroupId": null,
      "outGroupId": "4191"
    },
    {
      "id": "HKMN-02",
      "name": "桜井",
      "yahooStationId": "25947",
      "inGroupId": "4190",
      "outGroupId": "4191"
    },
    {
      "id": "HKMN-03",
      "name": "牧落",
      "yahooStationId": "26185",
      "inGroupId": "4190",
      "outGroupId": "4191"
    },
    {
      "id": "HKMN-04",
      "name": "箕面",
      "yahooStationId": "26212",
      "inGroupId": "4190",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 173,
    "2": 106,
    "3": 141
  }
};
