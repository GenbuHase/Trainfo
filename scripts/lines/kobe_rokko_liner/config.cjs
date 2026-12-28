// 六甲ライナー Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kobe_rokko_liner",
  "name": "六甲ライナー",
  "stationsFilePath": "src/data/lines/kobe_rokko_liner/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kobe_rokko_liner/stationTimetables.json",
    "globalTimetable": "src/data/lines/kobe_rokko_liner/globalTimetable.json"
  },
  "stations": [
    {
      "id": "RL-01",
      "name": "住吉",
      "yahooStationId": "26413",
      "inGroupId": null,
      "outGroupId": "5911"
    },
    {
      "id": "RL-02",
      "name": "魚崎",
      "yahooStationId": "26286",
      "inGroupId": "5910",
      "outGroupId": "5911"
    },
    {
      "id": "RL-03",
      "name": "南魚崎",
      "yahooStationId": "26565",
      "inGroupId": "5910",
      "outGroupId": "5911"
    },
    {
      "id": "RL-04",
      "name": "アイランド北口",
      "yahooStationId": "26246",
      "inGroupId": "5910",
      "outGroupId": "5911"
    },
    {
      "id": "RL-05",
      "name": "アイランドセンター",
      "yahooStationId": "26247",
      "inGroupId": "5910",
      "outGroupId": "5911"
    },
    {
      "id": "RL-06",
      "name": "マリンパーク",
      "yahooStationId": "26551",
      "inGroupId": "5910",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 107,
    "2": 98,
    "3": 168,
    "4": 67,
    "5": 77
  }
};
