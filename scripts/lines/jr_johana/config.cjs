// JR城端線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "jr_johana",
  "name": "JR城端線",
  "stationsFilePath": "src/data/lines/jr_johana/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/jr_johana/stationTimetables.json",
    "globalTimetable": "src/data/lines/jr_johana/globalTimetable.json"
  },
  "stations": [
    {
      "id": "JRJH-01",
      "name": "高岡",
      "yahooStationId": "24698",
      "inGroupId": null,
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-02",
      "name": "新高岡",
      "yahooStationId": "29681",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-03",
      "name": "二塚",
      "yahooStationId": "24766",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-04",
      "name": "林",
      "yahooStationId": "24747",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-05",
      "name": "戸出",
      "yahooStationId": "24717",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-06",
      "name": "油田",
      "yahooStationId": "24616",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-07",
      "name": "砺波",
      "yahooStationId": "24719",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-08",
      "name": "東野尻",
      "yahooStationId": "24756",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-09",
      "name": "高儀",
      "yahooStationId": "24700",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-10",
      "name": "福野",
      "yahooStationId": "24762",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-11",
      "name": "東石黒",
      "yahooStationId": "24750",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-12",
      "name": "福光",
      "yahooStationId": "24763",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-13",
      "name": "越中山田",
      "yahooStationId": "24642",
      "inGroupId": "1540",
      "outGroupId": "1541"
    },
    {
      "id": "JRJH-14",
      "name": "城端",
      "yahooStationId": "24696",
      "inGroupId": "1540",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 158,
    "2": 139,
    "3": 126,
    "4": 236,
    "5": 301,
    "6": 227,
    "7": 198,
    "8": 145,
    "9": 210,
    "10": 239,
    "11": 233,
    "12": 215,
    "13": 199
  }
};
