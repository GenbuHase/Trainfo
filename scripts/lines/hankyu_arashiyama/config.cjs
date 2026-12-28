// 阪急嵐山線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_arashiyama",
  "name": "阪急嵐山線",
  "stationsFilePath": "src/data/lines/hankyu_arashiyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_arashiyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_arashiyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKAR-01",
      "name": "桂",
      "yahooStationId": "25624",
      "inGroupId": null,
      "outGroupId": "4221"
    },
    {
      "id": "HKAR-02",
      "name": "上桂",
      "yahooStationId": "25625",
      "inGroupId": "4220",
      "outGroupId": "4221"
    },
    {
      "id": "HKAR-03",
      "name": "松尾大社",
      "yahooStationId": "25764",
      "inGroupId": "4220",
      "outGroupId": "4221"
    },
    {
      "id": "HKAR-04",
      "name": "嵐山",
      "yahooStationId": "25590",
      "inGroupId": "4220",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "通勤特急": "commuter_limited_exp",
    "特急": "limited_exp",
    "快速特急": "limited_exp",
    "準特急": "semi_limited_exp",
    "通勤急行": "commuter_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 135,
    "2": 130,
    "3": 123
  }
};
