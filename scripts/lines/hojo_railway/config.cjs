// 北条鉄道北条線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hojo_railway",
  "name": "北条鉄道北条線",
  "stationsFilePath": "src/data/lines/hojo_railway/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hojo_railway/stationTimetables.json",
    "globalTimetable": "src/data/lines/hojo_railway/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HOJ-01",
      "name": "粟生",
      "yahooStationId": "26248",
      "inGroupId": null,
      "outGroupId": "5961"
    },
    {
      "id": "HOJ-02",
      "name": "網引",
      "yahooStationId": "26257",
      "inGroupId": "5960",
      "outGroupId": "5961"
    },
    {
      "id": "HOJ-03",
      "name": "田原",
      "yahooStationId": "26443",
      "inGroupId": "5960",
      "outGroupId": "5961"
    },
    {
      "id": "HOJ-04",
      "name": "法華口",
      "yahooStationId": "26541",
      "inGroupId": "5960",
      "outGroupId": "5961"
    },
    {
      "id": "HOJ-05",
      "name": "播磨下里",
      "yahooStationId": "26506",
      "inGroupId": "5960",
      "outGroupId": "5961"
    },
    {
      "id": "HOJ-06",
      "name": "長",
      "yahooStationId": "26307",
      "inGroupId": "5960",
      "outGroupId": "5961"
    },
    {
      "id": "HOJ-07",
      "name": "播磨横田",
      "yahooStationId": "26511",
      "inGroupId": "5960",
      "outGroupId": "5961"
    },
    {
      "id": "HOJ-08",
      "name": "北条町",
      "yahooStationId": "26542",
      "inGroupId": "5960",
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
    "1": 287,
    "2": 124,
    "3": 156,
    "4": 196,
    "5": 181,
    "6": 161,
    "7": 225
  }
};
