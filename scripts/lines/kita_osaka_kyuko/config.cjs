// 北大阪急行南北線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kita_osaka_kyuko",
  "name": "北大阪急行南北線",
  "stationsFilePath": "src/data/lines/kita_osaka_kyuko/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kita_osaka_kyuko/stationTimetables.json",
    "globalTimetable": "src/data/lines/kita_osaka_kyuko/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KOK-01",
      "name": "江坂",
      "yahooStationId": "25850",
      "inGroupId": null,
      "outGroupId": "5651"
    },
    {
      "id": "KOK-02",
      "name": "緑地公園",
      "yahooStationId": "26239",
      "inGroupId": "5650",
      "outGroupId": "5651"
    },
    {
      "id": "KOK-03",
      "name": "桃山台",
      "yahooStationId": "26219",
      "inGroupId": "5650",
      "outGroupId": "5651"
    },
    {
      "id": "KOK-04",
      "name": "千里中央",
      "yahooStationId": "26006",
      "inGroupId": "5650",
      "outGroupId": "5651"
    },
    {
      "id": "KOK-05",
      "name": "箕面船場阪大前",
      "yahooStationId": "29809",
      "inGroupId": "5650",
      "outGroupId": "5651"
    },
    {
      "id": "KOK-06",
      "name": "箕面萱野",
      "yahooStationId": "29810",
      "inGroupId": "5650",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 10,
  "baseSectionSeconds": {
    "1": 158,
    "2": 167,
    "3": 141,
    "4": 144,
    "5": 102
  }
};
