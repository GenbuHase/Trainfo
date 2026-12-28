// 京都丹後鉄道宮福線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "tantetsu_miyafuku",
  "name": "京都丹後鉄道宮福線",
  "stationsFilePath": "src/data/lines/tantetsu_miyafuku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/tantetsu_miyafuku/stationTimetables.json",
    "globalTimetable": "src/data/lines/tantetsu_miyafuku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KTR-F-01",
      "name": "福知山",
      "yahooStationId": "25751",
      "inGroupId": null,
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-02",
      "name": "福知山市民病院口",
      "yahooStationId": "25585",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-03",
      "name": "荒河かしの木台",
      "yahooStationId": "25589",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-04",
      "name": "牧",
      "yahooStationId": "25761",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-05",
      "name": "下天津",
      "yahooStationId": "25686",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-06",
      "name": "公庄",
      "yahooStationId": "25659",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-07",
      "name": "大江",
      "yahooStationId": "25610",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-08",
      "name": "大江高校前",
      "yahooStationId": "25611",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-09",
      "name": "二俣",
      "yahooStationId": "25756",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-10",
      "name": "大江山口内宮",
      "yahooStationId": "25612",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-11",
      "name": "辛皮",
      "yahooStationId": "25633",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-12",
      "name": "喜多",
      "yahooStationId": "25638",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-13",
      "name": "宮村",
      "yahooStationId": "25775",
      "inGroupId": "5591",
      "outGroupId": "5590"
    },
    {
      "id": "KTR-F-14",
      "name": "宮津",
      "yahooStationId": "25773",
      "inGroupId": "5591",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid",
    "大江山": "rapid",
    "はしだて": "limited_exp",
    "たんごリレー": "limited_exp",
    "特急": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 118,
    "2": 115,
    "3": 166,
    "4": 190,
    "5": 165,
    "6": 187,
    "7": 84,
    "8": 153,
    "9": 165,
    "10": 262,
    "11": 377,
    "12": 129,
    "13": 117
  }
};
