// JR北海道新幹線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_hokkaido_shinkansen",
  "name": "JR北海道新幹線",
  "stationsFilePath": "src/data/lines/jr_hokkaido_shinkansen/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_hokkaido_shinkansen/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_hokkaido_shinkansen/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKS-01",
      "name": "新青森",
      "yahooStationId": "20698",
      "inGroupId": null,
      "outGroupId": "8021"
    },
    {
      "id": "HKS-02",
      "name": "奥津軽いまべつ",
      "yahooStationId": "20714",
      "inGroupId": "8020",
      "outGroupId": "8021"
    },
    {
      "id": "HKS-03",
      "name": "木古内",
      "yahooStationId": "20151",
      "inGroupId": "8020",
      "outGroupId": "8021"
    },
    {
      "id": "HKS-04",
      "name": "新函館北斗",
      "yahooStationId": "20090",
      "inGroupId": "8020",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "はやぶさ": "hayabusa",
    "はやて": "hayate"
  },
  "defaultTrainType": "hayabusa",
  "defaultCars": 10,
  "baseSectionSeconds": {
    "1": 652,
    "2": 999,
    "3": 529
  }
};
