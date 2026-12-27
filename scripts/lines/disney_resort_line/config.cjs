// ディズニーリゾートライン Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "disney_resort_line",
  "name": "ディズニーリゾートライン",
  "stationsFilePath": "src/data/lines/disney_resort_line/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/disney_resort_line/stationTimetables.json",
    "globalTimetable": "src/data/lines/disney_resort_line/globalTimetable.json"
  },
  "stations": [
    {
      "id": "DRL-01",
      "name": "リゾートゲートウェイ・ステーション",
      "yahooStationId": "29369",
      "inGroupId": null,
      "outGroupId": "6771"
    },
    {
      "id": "DRL-02",
      "name": "東京ディズニーランド・ステーション",
      "yahooStationId": "29370",
      "inGroupId": null,
      "outGroupId": "6771"
    },
    {
      "id": "DRL-03",
      "name": "ベイサイド・ステーション",
      "yahooStationId": "29371",
      "inGroupId": "6781",
      "outGroupId": null
    },
    {
      "id": "DRL-04",
      "name": "東京ディズニーシー・ステーション",
      "yahooStationId": "29372",
      "inGroupId": "6781",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 101,
    "2": 144,
    "3": 178
  }
};
