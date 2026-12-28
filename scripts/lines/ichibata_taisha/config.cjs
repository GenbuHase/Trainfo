// 一畑電車大社線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ichibata_taisha",
  "name": "一畑電車大社線",
  "stationsFilePath": "src/data/lines/ichibata_taisha/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ichibata_taisha/stationTimetables.json",
    "globalTimetable": "src/data/lines/ichibata_taisha/globalTimetable.json"
  },
  "stations": [
    {
      "id": "IBT-01",
      "name": "川跡",
      "yahooStationId": "26960",
      "inGroupId": null,
      "outGroupId": "6011"
    },
    {
      "id": "IBT-02",
      "name": "高浜",
      "yahooStationId": "26985",
      "inGroupId": "6010",
      "outGroupId": "6011"
    },
    {
      "id": "IBT-03",
      "name": "遙堪",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "IBT-04",
      "name": "浜山公園北口",
      "yahooStationId": "27012",
      "inGroupId": "6010",
      "outGroupId": "6011"
    },
    {
      "id": "IBT-05",
      "name": "出雲大社前",
      "yahooStationId": "26927",
      "inGroupId": "6010",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "express",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 258,
    "2": 1800,
    "3": 1800,
    "4": 192
  }
};
