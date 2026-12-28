// JR羽衣線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_hanwa_hagoromo",
  "name": "JR羽衣線",
  "stationsFilePath": "src/data/lines/jr_hanwa_hagoromo/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_hanwa_hagoromo/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_hanwa_hagoromo/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JR-R33",
      "name": "鳳",
      "yahooStationId": "25860",
      "inGroupId": null,
      "outGroupId": "1721"
    },
    {
      "id": "JR-R33H",
      "name": "東羽衣",
      "yahooStationId": "26145",
      "inGroupId": "1730",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 147
  }
};
