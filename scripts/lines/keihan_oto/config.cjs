// 京阪鴨東線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "keihan_oto",
  "name": "京阪鴨東線",
  "stationsFilePath": "src/data/lines/keihan_oto/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/keihan_oto/stationTimetables.json",
    "globalTimetable": "src/data/lines/keihan_oto/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KHO-01",
      "name": "三条",
      "yahooStationId": "25676",
      "inGroupId": null,
      "outGroupId": "4061"
    },
    {
      "id": "KHO-02",
      "name": "神宮丸太町",
      "yahooStationId": "25766",
      "inGroupId": "4060",
      "outGroupId": "4061"
    },
    {
      "id": "KHO-03",
      "name": "出町柳",
      "yahooStationId": "25717",
      "inGroupId": "4060",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "快速特急": "rapid_limited_exp",
    "洛楽": "rapid_limited_exp",
    "ライナー": "limited_exp",
    "特急": "limited_exp",
    "通勤快急": "commuter_rapid_exp",
    "快速急行": "rapid_exp",
    "深夜急行": "midnight_exp",
    "急行": "express",
    "通勤準急": "semi_exp",
    "準急": "semi_exp",
    "区間急行": "section_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 7,
  "baseSectionSeconds": {
    "1": 87,
    "2": 100
  }
};
