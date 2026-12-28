// 名鉄知多新線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_chita_new",
  "name": "名鉄知多新線",
  "stationsFilePath": "src/data/lines/meitetsu_chita_new/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_chita_new/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_chita_new/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KCN-01",
      "name": "富貴",
      "yahooStationId": "25134",
      "inGroupId": null,
      "outGroupId": "3611"
    },
    {
      "id": "KCN-02",
      "name": "上野間",
      "yahooStationId": "24885",
      "inGroupId": "3610",
      "outGroupId": "3611"
    },
    {
      "id": "KCN-03",
      "name": "美浜緑苑",
      "yahooStationId": "25206",
      "inGroupId": "3610",
      "outGroupId": "3611"
    },
    {
      "id": "KCN-04",
      "name": "知多奥田",
      "yahooStationId": "25034",
      "inGroupId": "3610",
      "outGroupId": "3611"
    },
    {
      "id": "KCN-05",
      "name": "野間",
      "yahooStationId": "25101",
      "inGroupId": "3610",
      "outGroupId": "3611"
    },
    {
      "id": "KCN-06",
      "name": "内海",
      "yahooStationId": "24828",
      "inGroupId": "3610",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "ミュースカイ": "mu_sky",
    "快速特急": "rapid_limited_exp",
    "特急": "limited_exp",
    "快速急行": "rapid_exp",
    "急行": "express",
    "準急": "semi_exp",
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 342,
    "2": 79,
    "3": 115,
    "4": 130,
    "5": 233
  }
};
