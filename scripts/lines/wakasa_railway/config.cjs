// 若桜鉄道若桜線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "wakasa_railway",
  "name": "若桜鉄道若桜線",
  "stationsFilePath": "src/data/lines/wakasa_railway/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/wakasa_railway/stationTimetables.json",
    "globalTimetable": "src/data/lines/wakasa_railway/globalTimetable.json"
  },
  "stations": [
    {
      "id": "WKS-01",
      "name": "郡家",
      "yahooStationId": "26865",
      "inGroupId": null,
      "outGroupId": "5991"
    },
    {
      "id": "WKS-02",
      "name": "八頭高校前",
      "yahooStationId": "29109",
      "inGroupId": "5990",
      "outGroupId": "5991"
    },
    {
      "id": "WKS-03",
      "name": "因幡船岡",
      "yahooStationId": "26849",
      "inGroupId": "5990",
      "outGroupId": "5991"
    },
    {
      "id": "WKS-04",
      "name": "隼",
      "yahooStationId": "26891",
      "inGroupId": "5990",
      "outGroupId": "5991"
    },
    {
      "id": "WKS-05",
      "name": "安部",
      "yahooStationId": "26847",
      "inGroupId": "5990",
      "outGroupId": "5991"
    },
    {
      "id": "WKS-06",
      "name": "八東",
      "yahooStationId": "26888",
      "inGroupId": "5990",
      "outGroupId": "5991"
    },
    {
      "id": "WKS-07",
      "name": "徳丸",
      "yahooStationId": "29382",
      "inGroupId": "5990",
      "outGroupId": "5991"
    },
    {
      "id": "WKS-08",
      "name": "丹比",
      "yahooStationId": "26876",
      "inGroupId": "5990",
      "outGroupId": "5991"
    },
    {
      "id": "WKS-09",
      "name": "若桜",
      "yahooStationId": "26913",
      "inGroupId": "5990",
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
    "1": 116,
    "2": 137,
    "3": 214,
    "4": 260,
    "5": 276,
    "6": 182,
    "7": 207,
    "8": 423
  }
};
