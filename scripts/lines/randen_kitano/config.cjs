// 嵐電北野線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "randen_kitano",
  "name": "嵐電北野線",
  "stationsFilePath": "src/data/lines/randen_kitano/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/randen_kitano/stationTimetables.json",
    "globalTimetable": "src/data/lines/randen_kitano/globalTimetable.json"
  },
  "stations": [
    {
      "id": "RDK-01",
      "name": "北野白梅町",
      "yahooStationId": "25640",
      "inGroupId": null,
      "outGroupId": "5551"
    },
    {
      "id": "RDK-02",
      "name": "等持院・立命館大学衣笠キャンパス前",
      "yahooStationId": "25719",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-03",
      "name": "龍安寺",
      "yahooStationId": "25794",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-04",
      "name": "妙心寺",
      "yahooStationId": "25768",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-05",
      "name": "御室仁和寺",
      "yahooStationId": "25620",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-06",
      "name": "宇多野",
      "yahooStationId": "25698",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-07",
      "name": "鳴滝",
      "yahooStationId": "25733",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-08",
      "name": "常盤",
      "yahooStationId": "25721",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-09",
      "name": "撮影所前",
      "yahooStationId": "29775",
      "inGroupId": "5550",
      "outGroupId": "5551"
    },
    {
      "id": "RDK-10",
      "name": "帷子ノ辻",
      "yahooStationId": "25623",
      "inGroupId": "5550",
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
    "1": 127,
    "2": 68,
    "3": 76,
    "4": 86,
    "5": 85,
    "6": 116,
    "7": 83,
    "8": 115,
    "9": 64
  }
};
