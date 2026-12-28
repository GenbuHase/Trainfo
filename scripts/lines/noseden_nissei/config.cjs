// 能勢電鉄日生線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "noseden_nissei",
  "name": "能勢電鉄日生線",
  "stationsFilePath": "src/data/lines/noseden_nissei/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/noseden_nissei/stationTimetables.json",
    "globalTimetable": "src/data/lines/noseden_nissei/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NSN-01",
      "name": "山下",
      "yahooStationId": "26582",
      "inGroupId": null,
      "outGroupId": "5731"
    },
    {
      "id": "NSN-02",
      "name": "日生中央",
      "yahooStationId": "26473",
      "inGroupId": "5730",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "特急": "limited_exp",
    "日生エクスプレス": "limited_exp"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 222
  }
};
