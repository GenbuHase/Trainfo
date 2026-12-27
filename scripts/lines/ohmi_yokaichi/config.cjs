// 近江鉄道八日市線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ohmi_yokaichi",
  "name": "近江鉄道八日市線",
  "stationsFilePath": "src/data/lines/ohmi_yokaichi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ohmi_yokaichi/stationTimetables.json",
    "globalTimetable": "src/data/lines/ohmi_yokaichi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OHY-01",
      "name": "八日市",
      "yahooStationId": "25580",
      "inGroupId": null,
      "outGroupId": "5501"
    },
    {
      "id": "OHY-02",
      "name": "新八日市",
      "yahooStationId": "25533",
      "inGroupId": "5500",
      "outGroupId": "5501"
    },
    {
      "id": "OHY-03",
      "name": "太郎坊宮前",
      "yahooStationId": "25541",
      "inGroupId": "5500",
      "outGroupId": "5501"
    },
    {
      "id": "OHY-04",
      "name": "市辺",
      "yahooStationId": "25484",
      "inGroupId": "5500",
      "outGroupId": "5501"
    },
    {
      "id": "OHY-05",
      "name": "平田",
      "yahooStationId": "25562",
      "inGroupId": "5500",
      "outGroupId": "5501"
    },
    {
      "id": "OHY-06",
      "name": "武佐",
      "yahooStationId": "25577",
      "inGroupId": "5500",
      "outGroupId": "5501"
    },
    {
      "id": "OHY-07",
      "name": "近江八幡",
      "yahooStationId": "25495",
      "inGroupId": "5500",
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
    "1": 76,
    "2": 87,
    "3": 179,
    "4": 195,
    "5": 165,
    "6": 263
  }
};
