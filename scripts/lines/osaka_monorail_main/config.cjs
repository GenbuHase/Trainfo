// 大阪モノレール本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_monorail_main",
  "name": "大阪モノレール本線",
  "stationsFilePath": "src/data/lines/osaka_monorail_main/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_monorail_main/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_monorail_main/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMR-01",
      "name": "大阪空港",
      "yahooStationId": "29175",
      "inGroupId": null,
      "outGroupId": "5631"
    },
    {
      "id": "OMR-02",
      "name": "蛍池",
      "yahooStationId": "26181",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-03",
      "name": "柴原阪大前",
      "yahooStationId": "25972",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-04",
      "name": "少路",
      "yahooStationId": "25957",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-05",
      "name": "千里中央",
      "yahooStationId": "26005",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-06",
      "name": "山田",
      "yahooStationId": "26230",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-07",
      "name": "万博記念公園",
      "yahooStationId": "26135",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-08",
      "name": "宇野辺",
      "yahooStationId": "25835",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-09",
      "name": "南茨木",
      "yahooStationId": "26205",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-10",
      "name": "沢良宜",
      "yahooStationId": "29188",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-11",
      "name": "摂津",
      "yahooStationId": "29189",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-12",
      "name": "南摂津",
      "yahooStationId": "29190",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-13",
      "name": "大日",
      "yahooStationId": "26040",
      "inGroupId": "5630",
      "outGroupId": "5631"
    },
    {
      "id": "OMR-14",
      "name": "門真市",
      "yahooStationId": "25873",
      "inGroupId": "5630",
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
    "1": 85,
    "2": 112,
    "3": 152,
    "4": 172,
    "5": 174,
    "6": 132,
    "7": 203,
    "8": 111,
    "9": 115,
    "10": 144,
    "11": 166,
    "12": 182,
    "13": 134
  }
};
