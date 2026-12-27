// Osaka Metroニュートラム Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_nanko",
  "name": "Osaka Metroニュートラム",
  "stationsFilePath": "src/data/lines/osaka_metro_nanko/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_nanko/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_nanko/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMP-01",
      "name": "コスモスクエア",
      "yahooStationId": "29217",
      "inGroupId": null,
      "outGroupId": "4351"
    },
    {
      "id": "OMP-02",
      "name": "トレードセンター前",
      "yahooStationId": "29218",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-03",
      "name": "中ふ頭",
      "yahooStationId": "26086",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-04",
      "name": "ポートタウン西",
      "yahooStationId": "26183",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-05",
      "name": "ポートタウン東",
      "yahooStationId": "26184",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-06",
      "name": "フェリーターミナル",
      "yahooStationId": "26161",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-07",
      "name": "南港東",
      "yahooStationId": "26099",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-08",
      "name": "南港口",
      "yahooStationId": "26098",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-09",
      "name": "平林",
      "yahooStationId": "26159",
      "inGroupId": "4350",
      "outGroupId": "4351"
    },
    {
      "id": "OMP-10",
      "name": "住之江公園",
      "yahooStationId": "25990",
      "inGroupId": "4350",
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
    "1": 73,
    "2": 105,
    "3": 92,
    "4": 90,
    "5": 183,
    "6": 103,
    "7": 100,
    "8": 161,
    "9": 166
  }
};
