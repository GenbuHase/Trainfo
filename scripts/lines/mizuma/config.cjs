// 水間鉄道水間線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "mizuma",
  "name": "水間鉄道水間線",
  "stationsFilePath": "src/data/lines/mizuma/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/mizuma/stationTimetables.json",
    "globalTimetable": "src/data/lines/mizuma/globalTimetable.json"
  },
  "stations": [
    {
      "id": "MZM-01",
      "name": "貝塚",
      "yahooStationId": "25866",
      "inGroupId": null,
      "outGroupId": "5711"
    },
    {
      "id": "MZM-02",
      "name": "貝塚市役所前",
      "yahooStationId": "25867",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-03",
      "name": "近義の里",
      "yahooStationId": "25935",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-04",
      "name": "石才",
      "yahooStationId": "25821",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-05",
      "name": "清児",
      "yahooStationId": "26001",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-06",
      "name": "名越",
      "yahooStationId": "26097",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-07",
      "name": "森",
      "yahooStationId": "26220",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-08",
      "name": "三ツ松",
      "yahooStationId": "26199",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-09",
      "name": "三ヶ山口",
      "yahooStationId": "26196",
      "inGroupId": "5710",
      "outGroupId": "5711"
    },
    {
      "id": "MZM-10",
      "name": "水間観音",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 97,
    "2": 59,
    "3": 110,
    "4": 101,
    "5": 70,
    "6": 126,
    "7": 66,
    "8": 68,
    "9": 69
  }
};
