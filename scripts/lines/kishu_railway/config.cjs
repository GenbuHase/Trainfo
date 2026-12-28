// 紀州鉄道線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kishu_railway",
  "name": "紀州鉄道線",
  "stationsFilePath": "src/data/lines/kishu_railway/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kishu_railway/stationTimetables.json",
    "globalTimetable": "src/data/lines/kishu_railway/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KSH-01",
      "name": "御坊",
      "yahooStationId": "26781",
      "inGroupId": null,
      "outGroupId": "5981"
    },
    {
      "id": "KSH-02",
      "name": "学門",
      "yahooStationId": "26739",
      "inGroupId": "5980",
      "outGroupId": "5981"
    },
    {
      "id": "KSH-03",
      "name": "紀伊御坊",
      "yahooStationId": "26747",
      "inGroupId": "5980",
      "outGroupId": "5981"
    },
    {
      "id": "KSH-04",
      "name": "市役所前",
      "yahooStationId": "26791",
      "inGroupId": "5980",
      "outGroupId": "5981"
    },
    {
      "id": "KSH-05",
      "name": "西御坊",
      "yahooStationId": "26814",
      "inGroupId": "5980",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 184,
    "2": 65,
    "3": 91,
    "4": 71
  }
};
