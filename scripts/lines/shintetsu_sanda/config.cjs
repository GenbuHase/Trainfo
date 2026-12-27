// 神戸電鉄三田線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "shintetsu_sanda",
  "name": "神戸電鉄三田線",
  "stationsFilePath": "src/data/lines/shintetsu_sanda/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/shintetsu_sanda/stationTimetables.json",
    "globalTimetable": "src/data/lines/shintetsu_sanda/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBS2-01",
      "name": "有馬口",
      "yahooStationId": "26266",
      "inGroupId": null,
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-02",
      "name": "五社",
      "yahooStationId": "26364",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-03",
      "name": "岡場",
      "yahooStationId": "26305",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-04",
      "name": "田尾寺",
      "yahooStationId": "26423",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-05",
      "name": "二郎",
      "yahooStationId": "26497",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-06",
      "name": "道場南口",
      "yahooStationId": "26462",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-07",
      "name": "神鉄道場",
      "yahooStationId": "26403",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-08",
      "name": "横山",
      "yahooStationId": "26587",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-09",
      "name": "三田本町",
      "yahooStationId": "26374",
      "inGroupId": "5830",
      "outGroupId": "5831"
    },
    {
      "id": "KBS2-10",
      "name": "三田",
      "yahooStationId": "26373",
      "inGroupId": "5830",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "準急": "semi_exp",
    "急行": "express",
    "特快速": "special_rapid",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 110,
    "2": 163,
    "3": 141,
    "4": 137,
    "5": 91,
    "6": 115,
    "7": 120,
    "8": 102,
    "9": 80
  }
};
