// 智頭急行智頭線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "chizu_express",
  "name": "智頭急行智頭線",
  "stationsFilePath": "src/data/lines/chizu_express/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/chizu_express/stationTimetables.json",
    "globalTimetable": "src/data/lines/chizu_express/globalTimetable.json"
  },
  "stations": [
    {
      "id": "CHZ-01",
      "name": "上郡",
      "yahooStationId": "26320",
      "inGroupId": null,
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-02",
      "name": "苔縄",
      "yahooStationId": "26362",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-03",
      "name": "河野原円心",
      "yahooStationId": "26356",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-04",
      "name": "久崎",
      "yahooStationId": "26340",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-05",
      "name": "佐用",
      "yahooStationId": "26372",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-06",
      "name": "平福",
      "yahooStationId": "26527",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-07",
      "name": "石井",
      "yahooStationId": "26270",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-08",
      "name": "宮本武蔵",
      "yahooStationId": "27177",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-09",
      "name": "大原",
      "yahooStationId": "27049",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-10",
      "name": "西粟倉",
      "yahooStationId": "27123",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-11",
      "name": "あわくら温泉",
      "yahooStationId": "27036",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-12",
      "name": "山郷",
      "yahooStationId": "26908",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-13",
      "name": "恋山形",
      "yahooStationId": "26864",
      "inGroupId": "4580",
      "outGroupId": "4581"
    },
    {
      "id": "CHZ-14",
      "name": "智頭",
      "yahooStationId": "26878",
      "inGroupId": "4580",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "スーパーはくと": "limited_exp",
    "スーパーいなば": "limited_exp",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 180,
    "2": 140,
    "3": 245,
    "4": 250,
    "5": 238,
    "6": 228,
    "7": 179,
    "8": 140,
    "9": 217,
    "10": 168,
    "11": 325,
    "12": 153,
    "13": 254
  }
};
