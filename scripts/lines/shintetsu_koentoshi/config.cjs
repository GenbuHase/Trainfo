// 神戸電鉄公園都市線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "shintetsu_koentoshi",
  "name": "神戸電鉄公園都市線",
  "stationsFilePath": "src/data/lines/shintetsu_koentoshi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/shintetsu_koentoshi/stationTimetables.json",
    "globalTimetable": "src/data/lines/shintetsu_koentoshi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBK3-01",
      "name": "横山",
      "yahooStationId": "26587",
      "inGroupId": null,
      "outGroupId": "5841"
    },
    {
      "id": "KBK3-02",
      "name": "フラワータウン",
      "yahooStationId": "26537",
      "inGroupId": "5840",
      "outGroupId": "5841"
    },
    {
      "id": "KBK3-03",
      "name": "南ウッディタウン",
      "yahooStationId": "29076",
      "inGroupId": "5840",
      "outGroupId": "5841"
    },
    {
      "id": "KBK3-04",
      "name": "ウッディタウン中央",
      "yahooStationId": "29077",
      "inGroupId": "5840",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 165,
    "2": 184,
    "3": 104
  }
};
