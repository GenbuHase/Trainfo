// 伊勢鉄道伊勢線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ise_railway",
  "name": "伊勢鉄道伊勢線",
  "stationsFilePath": "src/data/lines/ise_railway/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ise_railway/stationTimetables.json",
    "globalTimetable": "src/data/lines/ise_railway/globalTimetable.json"
  },
  "stations": [
    {
      "id": "ISE-01",
      "name": "河原田",
      "yahooStationId": "25332",
      "inGroupId": null,
      "outGroupId": "5471"
    },
    {
      "id": "ISE-02",
      "name": "鈴鹿",
      "yahooStationId": "25375",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-03",
      "name": "玉垣",
      "yahooStationId": "25387",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-04",
      "name": "鈴鹿サーキット稲生",
      "yahooStationId": "25376",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-05",
      "name": "徳田",
      "yahooStationId": "25397",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-06",
      "name": "中瀬古",
      "yahooStationId": "25408",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-07",
      "name": "伊勢上野",
      "yahooStationId": "25270",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-08",
      "name": "河芸",
      "yahooStationId": "25329",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-09",
      "name": "東一身田",
      "yahooStationId": "25428",
      "inGroupId": "5470",
      "outGroupId": "5471"
    },
    {
      "id": "ISE-10",
      "name": "津",
      "yahooStationId": "25392",
      "inGroupId": "5470",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速みえ": "rapid_mie",
    "快速": "rapid_mie",
    "南紀": "limited_exp",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 210,
    "2": 180,
    "3": 131,
    "4": 121,
    "5": 101,
    "6": 92,
    "7": 143,
    "8": 178,
    "9": 162
  }
};
