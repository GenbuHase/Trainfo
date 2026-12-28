// 信楽高原鐵道信楽線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "shigaraki",
  "name": "信楽高原鐵道信楽線",
  "stationsFilePath": "src/data/lines/shigaraki/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/shigaraki/stationTimetables.json",
    "globalTimetable": "src/data/lines/shigaraki/globalTimetable.json"
  },
  "stations": [
    {
      "id": "SKR-01",
      "name": "貴生川",
      "yahooStationId": "25512",
      "inGroupId": null,
      "outGroupId": "5511"
    },
    {
      "id": "SKR-02",
      "name": "紫香楽宮跡",
      "yahooStationId": "25529",
      "inGroupId": "5510",
      "outGroupId": "5511"
    },
    {
      "id": "SKR-03",
      "name": "雲井",
      "yahooStationId": "25515",
      "inGroupId": "5510",
      "outGroupId": "5511"
    },
    {
      "id": "SKR-04",
      "name": "勅旨",
      "yahooStationId": "25543",
      "inGroupId": "5510",
      "outGroupId": "5511"
    },
    {
      "id": "SKR-05",
      "name": "玉桂寺前",
      "yahooStationId": "25513",
      "inGroupId": "5510",
      "outGroupId": "5511"
    },
    {
      "id": "SKR-06",
      "name": "信楽",
      "yahooStationId": "25528",
      "inGroupId": "5510",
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
    "1": 706,
    "2": 87,
    "3": 232,
    "4": 116,
    "5": 143
  }
};
