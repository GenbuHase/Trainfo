// JR東海交通事業城北線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "tkj_johoku",
  "name": "JR東海交通事業城北線",
  "stationsFilePath": "src/data/lines/tkj_johoku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/tkj_johoku/stationTimetables.json",
    "globalTimetable": "src/data/lines/tkj_johoku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TKJ-01",
      "name": "勝川",
      "yahooStationId": "24876",
      "inGroupId": null,
      "outGroupId": "5441"
    },
    {
      "id": "TKJ-02",
      "name": "味美",
      "yahooStationId": "24795",
      "inGroupId": "5440",
      "outGroupId": "5441"
    },
    {
      "id": "TKJ-03",
      "name": "比良",
      "yahooStationId": "25128",
      "inGroupId": "5440",
      "outGroupId": "5441"
    },
    {
      "id": "TKJ-04",
      "name": "小田井",
      "yahooStationId": "24857",
      "inGroupId": "5440",
      "outGroupId": "5441"
    },
    {
      "id": "TKJ-05",
      "name": "尾張星の宮",
      "yahooStationId": "24864",
      "inGroupId": "5440",
      "outGroupId": "5441"
    },
    {
      "id": "TKJ-06",
      "name": "枇杷島",
      "yahooStationId": "25131",
      "inGroupId": "5440",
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
    "1": 143,
    "2": 201,
    "3": 168,
    "4": 188,
    "5": 131
  }
};
