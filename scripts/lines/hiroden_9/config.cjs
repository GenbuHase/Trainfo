// 広島電鉄9号線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hiroden_9",
  "name": "広島電鉄9号線",
  "stationsFilePath": "src/data/lines/hiroden_9/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hiroden_9/stationTimetables.json",
    "globalTimetable": "src/data/lines/hiroden_9/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HD9-01",
      "name": "白島",
      "yahooStationId": "27352",
      "inGroupId": null,
      "outGroupId": "7400"
    },
    {
      "id": "HD9-02",
      "name": "家庭裁判所前",
      "yahooStationId": "27234",
      "inGroupId": "7401",
      "outGroupId": "7400"
    },
    {
      "id": "HD9-03",
      "name": "縮景園前",
      "yahooStationId": "27278",
      "inGroupId": "7401",
      "outGroupId": "7400"
    },
    {
      "id": "HD9-04",
      "name": "女学院前",
      "yahooStationId": "27297",
      "inGroupId": "7401",
      "outGroupId": "7400"
    },
    {
      "id": "HD9-05",
      "name": "八丁堀",
      "yahooStationId": "27351",
      "inGroupId": "7401",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local",
    "快速": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 79,
    "2": 76,
    "3": 77,
    "4": 126
  }
};
