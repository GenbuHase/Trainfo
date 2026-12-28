// 名鉄西尾線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_nishio",
  "name": "名鉄西尾線",
  "stationsFilePath": "src/data/lines/meitetsu_nishio/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_nishio/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_nishio/globalTimetable.json"
  },
  "stations": [
    {
      "id": "GN-01",
      "name": "新安城",
      "yahooStationId": "24977",
      "inGroupId": null,
      "outGroupId": "3651"
    },
    {
      "id": "GN-02",
      "name": "北安城",
      "yahooStationId": "24904",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-03",
      "name": "南安城",
      "yahooStationId": "25202",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-04",
      "name": "碧海古井",
      "yahooStationId": "25152",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-05",
      "name": "堀内公園",
      "yahooStationId": "25153",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-06",
      "name": "桜井",
      "yahooStationId": "25151",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-07",
      "name": "南桜井",
      "yahooStationId": "29642",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-08",
      "name": "米津",
      "yahooStationId": "25237",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-09",
      "name": "桜町前",
      "yahooStationId": "24950",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-10",
      "name": "西尾口",
      "yahooStationId": "25091",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-11",
      "name": "西尾",
      "yahooStationId": "25089",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-12",
      "name": "福地",
      "yahooStationId": "25136",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-13",
      "name": "上横須賀",
      "yahooStationId": "24889",
      "inGroupId": "3650",
      "outGroupId": "3651"
    },
    {
      "id": "GN-14",
      "name": "吉良吉田",
      "yahooStationId": "24911",
      "inGroupId": "3650",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "ミュースカイ": "mu_sky",
    "快速特急": "rapid_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 184,
    "2": 112,
    "3": 129,
    "4": 91,
    "5": 90,
    "6": 128,
    "7": 152,
    "8": 114,
    "9": 91,
    "10": 78,
    "11": 169,
    "12": 190,
    "13": 275
  }
};
