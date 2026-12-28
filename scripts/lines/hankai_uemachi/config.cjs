// 阪堺電気軌道上町線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankai_uemachi",
  "name": "阪堺電気軌道上町線",
  "stationsFilePath": "src/data/lines/hankai_uemachi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankai_uemachi/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankai_uemachi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKU-01",
      "name": "天王寺駅前",
      "yahooStationId": "26063",
      "inGroupId": null,
      "outGroupId": "5701"
    },
    {
      "id": "HKU-02",
      "name": "阿倍野",
      "yahooStationId": "25811",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-03",
      "name": "松虫",
      "yahooStationId": "26189",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-04",
      "name": "東天下茶屋",
      "yahooStationId": "26143",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-05",
      "name": "北畠",
      "yahooStationId": "25918",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-06",
      "name": "姫松",
      "yahooStationId": "26153",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-07",
      "name": "帝塚山三丁目",
      "yahooStationId": "26055",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-08",
      "name": "帝塚山四丁目",
      "yahooStationId": "26056",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-09",
      "name": "神ノ木",
      "yahooStationId": "25876",
      "inGroupId": "5700",
      "outGroupId": "5701"
    },
    {
      "id": "HKU-10",
      "name": "住吉",
      "yahooStationId": "25992",
      "inGroupId": "5700",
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
    "1": 109,
    "2": 174,
    "3": 92,
    "4": 161,
    "5": 105,
    "6": 115,
    "7": 96,
    "8": 80,
    "9": 122
  }
};
