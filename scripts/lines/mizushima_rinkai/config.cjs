// 水島臨海鉄道水島本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "mizushima_rinkai",
  "name": "水島臨海鉄道水島本線",
  "stationsFilePath": "src/data/lines/mizushima_rinkai/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/mizushima_rinkai/stationTimetables.json",
    "globalTimetable": "src/data/lines/mizushima_rinkai/globalTimetable.json"
  },
  "stations": [
    {
      "id": "MZR-01",
      "name": "倉敷市",
      "yahooStationId": "27075",
      "inGroupId": null,
      "outGroupId": "6041"
    },
    {
      "id": "MZR-02",
      "name": "球場前",
      "yahooStationId": "27066",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-03",
      "name": "西富井",
      "yahooStationId": "27127",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-04",
      "name": "福井",
      "yahooStationId": "27157",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-05",
      "name": "浦田",
      "yahooStationId": "27046",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-06",
      "name": "弥生",
      "yahooStationId": "27180",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-07",
      "name": "栄",
      "yahooStationId": "27085",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-08",
      "name": "常盤",
      "yahooStationId": "27116",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-09",
      "name": "水島",
      "yahooStationId": "27164",
      "inGroupId": "6040",
      "outGroupId": "6041"
    },
    {
      "id": "MZR-10",
      "name": "三菱自工前",
      "yahooStationId": "27166",
      "inGroupId": "6040",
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
    "1": 191,
    "2": 158,
    "3": 100,
    "4": 116,
    "5": 194,
    "6": 87,
    "7": 51,
    "8": 88,
    "9": 108
  }
};
