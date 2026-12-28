// 京都丹後鉄道宮舞線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "tantetsu_miyamai",
  "name": "京都丹後鉄道宮舞線",
  "stationsFilePath": "src/data/lines/tantetsu_miyamai/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/tantetsu_miyamai/stationTimetables.json",
    "globalTimetable": "src/data/lines/tantetsu_miyamai/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KTR-M-01",
      "name": "西舞鶴",
      "yahooStationId": "25738",
      "inGroupId": null,
      "outGroupId": "7941"
    },
    {
      "id": "KTR-M-02",
      "name": "四所",
      "yahooStationId": "25679",
      "inGroupId": "7940",
      "outGroupId": "7941"
    },
    {
      "id": "KTR-M-03",
      "name": "東雲",
      "yahooStationId": "25684",
      "inGroupId": "7940",
      "outGroupId": "7941"
    },
    {
      "id": "KTR-M-04",
      "name": "丹後神崎",
      "yahooStationId": "25707",
      "inGroupId": "7940",
      "outGroupId": "7941"
    },
    {
      "id": "KTR-M-05",
      "name": "丹後由良",
      "yahooStationId": "25709",
      "inGroupId": "7940",
      "outGroupId": "7941"
    },
    {
      "id": "KTR-M-06",
      "name": "栗田",
      "yahooStationId": "25658",
      "inGroupId": "7940",
      "outGroupId": "7941"
    },
    {
      "id": "KTR-M-07",
      "name": "宮津",
      "yahooStationId": "25773",
      "inGroupId": "7940",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 290,
    "2": 256,
    "3": 287,
    "4": 142,
    "5": 389,
    "6": 268
  }
};
