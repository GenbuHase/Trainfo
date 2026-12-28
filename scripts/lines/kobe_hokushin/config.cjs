// 神戸市営地下鉄北神線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kobe_hokushin",
  "name": "神戸市営地下鉄北神線",
  "stationsFilePath": "src/data/lines/kobe_hokushin/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kobe_hokushin/stationTimetables.json",
    "globalTimetable": "src/data/lines/kobe_hokushin/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBH-01",
      "name": "谷上",
      "yahooStationId": "26442",
      "inGroupId": null,
      "outGroupId": "8230"
    },
    {
      "id": "KBH-02",
      "name": "新神戸",
      "yahooStationId": "26400",
      "inGroupId": "8231",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 463
  }
};
