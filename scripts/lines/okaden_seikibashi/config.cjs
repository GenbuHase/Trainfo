// 岡山電気軌道清輝橋線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "okaden_seikibashi",
  "name": "岡山電気軌道清輝橋線",
  "stationsFilePath": "src/data/lines/okaden_seikibashi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/okaden_seikibashi/stationTimetables.json",
    "globalTimetable": "src/data/lines/okaden_seikibashi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OKS-01",
      "name": "柳川",
      "yahooStationId": "27179",
      "inGroupId": null,
      "outGroupId": "6031"
    },
    {
      "id": "OKS-02",
      "name": "郵便局前",
      "yahooStationId": "27181",
      "inGroupId": "6030",
      "outGroupId": "6031"
    },
    {
      "id": "OKS-03",
      "name": "田町",
      "yahooStationId": "27103",
      "inGroupId": "6030",
      "outGroupId": "6031"
    },
    {
      "id": "OKS-04",
      "name": "新西大寺町筋",
      "yahooStationId": "27091",
      "inGroupId": "6030",
      "outGroupId": "6031"
    },
    {
      "id": "OKS-05",
      "name": "大雲寺前",
      "yahooStationId": "27106",
      "inGroupId": "6030",
      "outGroupId": "6031"
    },
    {
      "id": "OKS-06",
      "name": "東中央町",
      "yahooStationId": "29596",
      "inGroupId": "6030",
      "outGroupId": "6031"
    },
    {
      "id": "OKS-07",
      "name": "清輝橋",
      "yahooStationId": "27093",
      "inGroupId": "6030",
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
    "1": 101,
    "2": 79,
    "3": 81,
    "4": 78,
    "5": 80,
    "6": 102
  }
};
