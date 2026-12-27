// Osaka Metro四つ橋線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_yotsubashi",
  "name": "Osaka Metro四つ橋線",
  "stationsFilePath": "src/data/lines/osaka_metro_yotsubashi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_yotsubashi/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_yotsubashi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMY-01",
      "name": "西梅田",
      "yahooStationId": "26102",
      "inGroupId": null,
      "outGroupId": "4291"
    },
    {
      "id": "OMY-02",
      "name": "肥後橋",
      "yahooStationId": "26150",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-03",
      "name": "本町",
      "yahooStationId": "26182",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-04",
      "name": "四ツ橋",
      "yahooStationId": "26236",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-05",
      "name": "なんば",
      "yahooStationId": "29090",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-06",
      "name": "大国町",
      "yahooStationId": "26039",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-07",
      "name": "花園町",
      "yahooStationId": "26128",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-08",
      "name": "岸里",
      "yahooStationId": "25904",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-09",
      "name": "玉出",
      "yahooStationId": "26036",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-10",
      "name": "北加賀屋",
      "yahooStationId": "25908",
      "inGroupId": "4290",
      "outGroupId": "4291"
    },
    {
      "id": "OMY-11",
      "name": "住之江公園",
      "yahooStationId": "25990",
      "inGroupId": "4290",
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
    "1": 114,
    "2": 122,
    "3": 136,
    "4": 111,
    "5": 137,
    "6": 158,
    "7": 137,
    "8": 147,
    "9": 129,
    "10": 175
  }
};
