// Osaka Metro千日前線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_sennichimae",
  "name": "Osaka Metro千日前線",
  "stationsFilePath": "src/data/lines/osaka_metro_sennichimae/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_sennichimae/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_sennichimae/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMS-01",
      "name": "野田阪神",
      "yahooStationId": "26118",
      "inGroupId": null,
      "outGroupId": "4311"
    },
    {
      "id": "OMS-02",
      "name": "玉川",
      "yahooStationId": "26034",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-03",
      "name": "阿波座",
      "yahooStationId": "25815",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-04",
      "name": "西長堀",
      "yahooStationId": "26109",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-05",
      "name": "桜川",
      "yahooStationId": "25948",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-06",
      "name": "なんば",
      "yahooStationId": "29090",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-07",
      "name": "日本橋",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "OMS-08",
      "name": "谷町九丁目",
      "yahooStationId": "26031",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-09",
      "name": "鶴橋",
      "yahooStationId": "26051",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-10",
      "name": "今里",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "OMS-11",
      "name": "新深江",
      "yahooStationId": "25982",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-12",
      "name": "小路",
      "yahooStationId": "25956",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-13",
      "name": "北巽",
      "yahooStationId": "25912",
      "inGroupId": "4310",
      "outGroupId": "4311"
    },
    {
      "id": "OMS-14",
      "name": "南巽",
      "yahooStationId": "26209",
      "inGroupId": "4310",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 80,
    "2": 152,
    "3": 91,
    "4": 113,
    "5": 96,
    "6": 103,
    "7": 114,
    "8": 147,
    "9": 158,
    "10": 129,
    "11": 102,
    "12": 114,
    "13": 148
  }
};
