// 岳南電車岳南線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "gakunan",
  "name": "岳南電車岳南線",
  "stationsFilePath": "src/data/lines/gakunan/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/gakunan/stationTimetables.json",
    "globalTimetable": "src/data/lines/gakunan/globalTimetable.json"
  },
  "stations": [
    {
      "id": "GKN-01",
      "name": "吉原",
      "yahooStationId": "23650",
      "inGroupId": null,
      "outGroupId": "5271"
    },
    {
      "id": "GKN-02",
      "name": "ジヤトコ前",
      "yahooStationId": "23591",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-03",
      "name": "吉原本町",
      "yahooStationId": "23651",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-04",
      "name": "本吉原",
      "yahooStationId": "23630",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-05",
      "name": "岳南原田",
      "yahooStationId": "23518",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-06",
      "name": "比奈",
      "yahooStationId": "23614",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-07",
      "name": "岳南富士岡",
      "yahooStationId": "23519",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-08",
      "name": "須津",
      "yahooStationId": "23564",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-09",
      "name": "神谷",
      "yahooStationId": "23509",
      "inGroupId": "5270",
      "outGroupId": "5271"
    },
    {
      "id": "GKN-10",
      "name": "岳南江尾",
      "yahooStationId": "23517",
      "inGroupId": "5270",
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
    "1": 241,
    "2": 62,
    "3": 60,
    "4": 166,
    "5": 123,
    "6": 125,
    "7": 136,
    "8": 116,
    "9": 140
  }
};
