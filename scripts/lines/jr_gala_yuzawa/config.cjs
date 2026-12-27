// JR上越線（ガーラ湯沢支線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_gala_yuzawa",
  "name": "JR上越線（ガーラ湯沢支線）",
  "stationsFilePath": "src/data/lines/jr_gala_yuzawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_gala_yuzawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_gala_yuzawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "GY-01",
      "name": "越後湯沢",
      "yahooStationId": "23938",
      "inGroupId": null,
      "outGroupId": "241"
    },
    {
      "id": "GY-02",
      "name": "ガーラ湯沢",
      "yahooStationId": "29269",
      "inGroupId": "250",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "たにがわ": "tanigawa",
    "普通": "tanigawa"
  },
  "defaultTrainType": "tanigawa",
  "defaultCars": 12,
  "baseSectionSeconds": {
    "1": 124
  }
};
