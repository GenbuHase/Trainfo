// 大阪モノレール彩都線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_monorail_saito",
  "name": "大阪モノレール彩都線",
  "stationsFilePath": "src/data/lines/osaka_monorail_saito/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_monorail_saito/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_monorail_saito/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMS2-01",
      "name": "万博記念公園",
      "yahooStationId": "26135",
      "inGroupId": null,
      "outGroupId": "5641"
    },
    {
      "id": "OMS2-02",
      "name": "公園東口",
      "yahooStationId": "29225",
      "inGroupId": "5640",
      "outGroupId": "5641"
    },
    {
      "id": "OMS2-03",
      "name": "阪大病院前",
      "yahooStationId": "29226",
      "inGroupId": "5640",
      "outGroupId": "5641"
    },
    {
      "id": "OMS2-04",
      "name": "豊川",
      "yahooStationId": "29586",
      "inGroupId": "5640",
      "outGroupId": "5641"
    },
    {
      "id": "OMS2-05",
      "name": "彩都西",
      "yahooStationId": "29587",
      "inGroupId": "5640",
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
    "1": 101,
    "2": 126,
    "3": 169,
    "4": 211
  }
};
