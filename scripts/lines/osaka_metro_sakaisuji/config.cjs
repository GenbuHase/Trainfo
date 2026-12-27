// Osaka Metro堺筋線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_sakaisuji",
  "name": "Osaka Metro堺筋線",
  "stationsFilePath": "src/data/lines/osaka_metro_sakaisuji/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_sakaisuji/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_sakaisuji/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMK-01",
      "name": "天神橋筋六丁目",
      "yahooStationId": "26061",
      "inGroupId": null,
      "outGroupId": "4321"
    },
    {
      "id": "OMK-02",
      "name": "扇町",
      "yahooStationId": "25852",
      "inGroupId": "4320",
      "outGroupId": "4321"
    },
    {
      "id": "OMK-03",
      "name": "南森町",
      "yahooStationId": "26211",
      "inGroupId": "4320",
      "outGroupId": "4321"
    },
    {
      "id": "OMK-04",
      "name": "北浜",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "OMK-05",
      "name": "堺筋本町",
      "yahooStationId": "25945",
      "inGroupId": "4320",
      "outGroupId": "4321"
    },
    {
      "id": "OMK-06",
      "name": "長堀橋",
      "yahooStationId": "26096",
      "inGroupId": "4320",
      "outGroupId": "4321"
    },
    {
      "id": "OMK-07",
      "name": "日本橋",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "OMK-08",
      "name": "恵美須町",
      "yahooStationId": "25851",
      "inGroupId": "4320",
      "outGroupId": "4321"
    },
    {
      "id": "OMK-09",
      "name": "動物園前",
      "yahooStationId": "26081",
      "inGroupId": "4320",
      "outGroupId": "4321"
    },
    {
      "id": "OMK-10",
      "name": "天下茶屋",
      "yahooStationId": "26059",
      "inGroupId": "4320",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "準急": "semi_exp",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 8,
  "baseSectionSeconds": {
    "1": 84,
    "2": 102,
    "3": 99,
    "4": 124,
    "5": 106,
    "6": 115,
    "7": 179,
    "8": 75,
    "9": 166
  }
};
