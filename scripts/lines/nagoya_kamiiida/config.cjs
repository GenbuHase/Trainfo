// 名古屋市営地下鉄上飯田線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nagoya_kamiiida",
  "name": "名古屋市営地下鉄上飯田線",
  "stationsFilePath": "src/data/lines/nagoya_kamiiida/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nagoya_kamiiida/stationTimetables.json",
    "globalTimetable": "src/data/lines/nagoya_kamiiida/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NGK-01",
      "name": "平安通",
      "yahooStationId": "25150",
      "inGroupId": null,
      "outGroupId": "5430"
    },
    {
      "id": "NGK-02",
      "name": "上飯田",
      "yahooStationId": "24881",
      "inGroupId": "5431",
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
    "1": 109
  }
};
