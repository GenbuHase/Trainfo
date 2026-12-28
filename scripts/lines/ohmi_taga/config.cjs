// 近江鉄道多賀線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ohmi_taga",
  "name": "近江鉄道多賀線",
  "stationsFilePath": "src/data/lines/ohmi_taga/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ohmi_taga/stationTimetables.json",
    "globalTimetable": "src/data/lines/ohmi_taga/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OHT-01",
      "name": "高宮",
      "yahooStationId": "25538",
      "inGroupId": null,
      "outGroupId": "5491"
    },
    {
      "id": "OHT-02",
      "name": "スクリーン",
      "yahooStationId": "29638",
      "inGroupId": "5490",
      "outGroupId": "5491"
    },
    {
      "id": "OHT-03",
      "name": "多賀大社前",
      "yahooStationId": "25539",
      "inGroupId": "5490",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 95,
    "2": 197
  }
};
