// 阪神神戸高速線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hanshin_kobe_kosoku",
  "name": "阪神神戸高速線",
  "stationsFilePath": "src/data/lines/hanshin_kobe_kosoku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hanshin_kobe_kosoku/stationTimetables.json",
    "globalTimetable": "src/data/lines/hanshin_kobe_kosoku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HSK-01",
      "name": "元町",
      "yahooStationId": "26574",
      "inGroupId": null,
      "outGroupId": "5750"
    },
    {
      "id": "HSK-02",
      "name": "西元町",
      "yahooStationId": "26493",
      "inGroupId": "5751",
      "outGroupId": "5750"
    },
    {
      "id": "HSK-03",
      "name": "高速神戸",
      "yahooStationId": "26352",
      "inGroupId": "5751",
      "outGroupId": "5750"
    },
    {
      "id": "HSK-04",
      "name": "新開地",
      "yahooStationId": "26399",
      "inGroupId": "5751",
      "outGroupId": "5750"
    },
    {
      "id": "HSK-05",
      "name": "大開",
      "yahooStationId": "26447",
      "inGroupId": "5751",
      "outGroupId": "5750"
    },
    {
      "id": "HSK-06",
      "name": "高速長田",
      "yahooStationId": "26353",
      "inGroupId": "5751",
      "outGroupId": "5750"
    },
    {
      "id": "HSK-07",
      "name": "西代",
      "yahooStationId": "26484",
      "inGroupId": "5751",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "直通特急": "direct_limited_exp",
    "区間特急": "section_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "区間急行": "section_exp",
    "急行": "express",
    "準急": "section_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 80,
    "2": 56,
    "3": 68,
    "4": 82,
    "5": 92,
    "6": 64
  }
};
