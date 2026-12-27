// あおなみ線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "aonami",
  "name": "あおなみ線",
  "stationsFilePath": "src/data/lines/aonami/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/aonami/stationTimetables.json",
    "globalTimetable": "src/data/lines/aonami/globalTimetable.json"
  },
  "stations": [
    {
      "id": "ANM-01",
      "name": "名古屋",
      "yahooStationId": "25077",
      "inGroupId": null,
      "outGroupId": "6901"
    },
    {
      "id": "ANM-02",
      "name": "ささしまライブ",
      "yahooStationId": "29495",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-03",
      "name": "小本",
      "yahooStationId": "29496",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-04",
      "name": "荒子",
      "yahooStationId": "29497",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-05",
      "name": "南荒子",
      "yahooStationId": "29498",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-06",
      "name": "中島",
      "yahooStationId": "29499",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-07",
      "name": "港北",
      "yahooStationId": "29500",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-08",
      "name": "荒子川公園",
      "yahooStationId": "29501",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-09",
      "name": "稲永",
      "yahooStationId": "29502",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-10",
      "name": "野跡",
      "yahooStationId": "29503",
      "inGroupId": "6900",
      "outGroupId": "6901"
    },
    {
      "id": "ANM-11",
      "name": "金城ふ頭",
      "yahooStationId": "29504",
      "inGroupId": "6900",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "ノンストップ": "rapid",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 97,
    "2": 190,
    "3": 99,
    "4": 89,
    "5": 80,
    "6": 110,
    "7": 105,
    "8": 132,
    "9": 167,
    "10": 238
  }
};
