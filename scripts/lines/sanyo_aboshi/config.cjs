// 山陽電鉄網干線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "sanyo_aboshi",
  "name": "山陽電鉄網干線",
  "stationsFilePath": "src/data/lines/sanyo_aboshi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/sanyo_aboshi/stationTimetables.json",
    "globalTimetable": "src/data/lines/sanyo_aboshi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "SYA-01",
      "name": "飾磨",
      "yahooStationId": "26388",
      "inGroupId": null,
      "outGroupId": "5931"
    },
    {
      "id": "SYA-02",
      "name": "西飾磨",
      "yahooStationId": "26481",
      "inGroupId": "5930",
      "outGroupId": "5931"
    },
    {
      "id": "SYA-03",
      "name": "夢前川",
      "yahooStationId": "26585",
      "inGroupId": "5930",
      "outGroupId": "5931"
    },
    {
      "id": "SYA-04",
      "name": "広畑",
      "yahooStationId": "26531",
      "inGroupId": "5930",
      "outGroupId": "5931"
    },
    {
      "id": "SYA-05",
      "name": "山陽天満",
      "yahooStationId": "26384",
      "inGroupId": "5930",
      "outGroupId": "5931"
    },
    {
      "id": "SYA-06",
      "name": "平松",
      "yahooStationId": "26528",
      "inGroupId": "5930",
      "outGroupId": "5931"
    },
    {
      "id": "SYA-07",
      "name": "山陽網干",
      "yahooStationId": "26378",
      "inGroupId": "5930",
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
    "1": 203,
    "2": 120,
    "3": 110,
    "4": 101,
    "5": 156,
    "6": 121
  }
};
