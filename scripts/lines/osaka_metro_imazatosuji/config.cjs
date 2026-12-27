// Osaka Metro今里筋線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_imazatosuji",
  "name": "Osaka Metro今里筋線",
  "stationsFilePath": "src/data/lines/osaka_metro_imazatosuji/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_imazatosuji/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_imazatosuji/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMI-01",
      "name": "井高野",
      "yahooStationId": "29578",
      "inGroupId": null,
      "outGroupId": "4341"
    },
    {
      "id": "OMI-02",
      "name": "瑞光四丁目",
      "yahooStationId": "29579",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-03",
      "name": "だいどう豊里",
      "yahooStationId": "29580",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-04",
      "name": "太子橋今市",
      "yahooStationId": "26012",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-05",
      "name": "清水",
      "yahooStationId": "29581",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-06",
      "name": "新森古市",
      "yahooStationId": "29582",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-07",
      "name": "関目成育",
      "yahooStationId": "29583",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-08",
      "name": "蒲生四丁目",
      "yahooStationId": "25896",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-09",
      "name": "鴫野",
      "yahooStationId": "25966",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-10",
      "name": "緑橋",
      "yahooStationId": "26201",
      "inGroupId": "4340",
      "outGroupId": "4341"
    },
    {
      "id": "OMI-11",
      "name": "今里",
      "yahooStationId": null,
      "inGroupId": null,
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
    "1": 115,
    "2": 117,
    "3": 194,
    "4": 139,
    "5": 106,
    "6": 136,
    "7": 160,
    "8": 113,
    "9": 154,
    "10": 158
  }
};
