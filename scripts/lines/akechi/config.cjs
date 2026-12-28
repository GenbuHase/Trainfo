// 明知鉄道明知線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "akechi",
  "name": "明知鉄道明知線",
  "stationsFilePath": "src/data/lines/akechi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/akechi/stationTimetables.json",
    "globalTimetable": "src/data/lines/akechi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "AKT2-01",
      "name": "恵那",
      "yahooStationId": "24387",
      "inGroupId": null,
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-02",
      "name": "東野",
      "yahooStationId": "24544",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-03",
      "name": "飯沼",
      "yahooStationId": "24369",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-04",
      "name": "阿木",
      "yahooStationId": "24365",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-05",
      "name": "飯羽間",
      "yahooStationId": "24370",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-06",
      "name": "極楽",
      "yahooStationId": "29658",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-07",
      "name": "岩村",
      "yahooStationId": "24380",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-08",
      "name": "花白温泉",
      "yahooStationId": "24535",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-09",
      "name": "山岡",
      "yahooStationId": "24606",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-10",
      "name": "野志",
      "yahooStationId": "29032",
      "inGroupId": "5250",
      "outGroupId": "5251"
    },
    {
      "id": "AKT2-11",
      "name": "明智",
      "yahooStationId": "24367",
      "inGroupId": "5250",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "急行": "express",
    "大正ロマン": "express"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 234,
    "2": 453,
    "3": 230,
    "4": 267,
    "5": 117,
    "6": 147,
    "7": 318,
    "8": 139,
    "9": 336,
    "10": 202
  }
};
