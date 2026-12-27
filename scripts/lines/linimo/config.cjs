// リニモ（東部丘陵線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "linimo",
  "name": "リニモ（東部丘陵線）",
  "stationsFilePath": "src/data/lines/linimo/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/linimo/stationTimetables.json",
    "globalTimetable": "src/data/lines/linimo/globalTimetable.json"
  },
  "stations": [
    {
      "id": "LNM-01",
      "name": "藤が丘",
      "yahooStationId": "25140",
      "inGroupId": null,
      "outGroupId": "6911"
    },
    {
      "id": "LNM-02",
      "name": "はなみずき通",
      "yahooStationId": "29536",
      "inGroupId": "6910",
      "outGroupId": "6911"
    },
    {
      "id": "LNM-03",
      "name": "杁ヶ池公園",
      "yahooStationId": "29537",
      "inGroupId": "6910",
      "outGroupId": "6911"
    },
    {
      "id": "LNM-04",
      "name": "長久手古戦場",
      "yahooStationId": "29538",
      "inGroupId": "6910",
      "outGroupId": "6911"
    },
    {
      "id": "LNM-05",
      "name": "芸大通",
      "yahooStationId": "29539",
      "inGroupId": "6910",
      "outGroupId": "6911"
    },
    {
      "id": "LNM-06",
      "name": "公園西",
      "yahooStationId": "29540",
      "inGroupId": "6910",
      "outGroupId": "6911"
    },
    {
      "id": "LNM-07",
      "name": "愛・地球博記念公園",
      "yahooStationId": "29541",
      "inGroupId": "6910",
      "outGroupId": "6911"
    },
    {
      "id": "LNM-08",
      "name": "陶磁資料館南",
      "yahooStationId": "29542",
      "inGroupId": "6910",
      "outGroupId": "6911"
    },
    {
      "id": "LNM-09",
      "name": "八草",
      "yahooStationId": "25223",
      "inGroupId": "6910",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 3,
  "baseSectionSeconds": {
    "1": 138,
    "2": 84,
    "3": 117,
    "4": 112,
    "5": 150,
    "6": 113,
    "7": 103,
    "8": 105
  }
};
