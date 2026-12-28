// 名古屋市営地下鉄名港線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nagoya_meiko",
  "name": "名古屋市営地下鉄名港線",
  "stationsFilePath": "src/data/lines/nagoya_meiko/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nagoya_meiko/stationTimetables.json",
    "globalTimetable": "src/data/lines/nagoya_meiko/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NGE-01",
      "name": "金山",
      "yahooStationId": "24877",
      "inGroupId": null,
      "outGroupId": "5401"
    },
    {
      "id": "NGE-02",
      "name": "日比野",
      "yahooStationId": "25127",
      "inGroupId": "5400",
      "outGroupId": "5401"
    },
    {
      "id": "NGE-03",
      "name": "六番町",
      "yahooStationId": "25239",
      "inGroupId": "5400",
      "outGroupId": "5401"
    },
    {
      "id": "NGE-04",
      "name": "東海通",
      "yahooStationId": "25047",
      "inGroupId": "5400",
      "outGroupId": "5401"
    },
    {
      "id": "NGE-05",
      "name": "港区役所",
      "yahooStationId": "25201",
      "inGroupId": "5400",
      "outGroupId": "5401"
    },
    {
      "id": "NGE-06",
      "name": "築地口",
      "yahooStationId": "25038",
      "inGroupId": "5400",
      "outGroupId": "5401"
    },
    {
      "id": "NGE-07",
      "name": "名古屋港",
      "yahooStationId": "25080",
      "inGroupId": "5400",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 163,
    "2": 127,
    "3": 145,
    "4": 103,
    "5": 99,
    "6": 102
  }
};
