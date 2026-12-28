// 京阪中之島線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "keihan_nakanoshima",
  "name": "京阪中之島線",
  "stationsFilePath": "src/data/lines/keihan_nakanoshima/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/keihan_nakanoshima/stationTimetables.json",
    "globalTimetable": "src/data/lines/keihan_nakanoshima/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KHN-01",
      "name": "中之島",
      "yahooStationId": "29649",
      "inGroupId": null,
      "outGroupId": "4051"
    },
    {
      "id": "KHN-02",
      "name": "渡辺橋",
      "yahooStationId": "29650",
      "inGroupId": "4050",
      "outGroupId": "4051"
    },
    {
      "id": "KHN-03",
      "name": "大江橋",
      "yahooStationId": "29651",
      "inGroupId": "4050",
      "outGroupId": "4051"
    },
    {
      "id": "KHN-04",
      "name": "なにわ橋",
      "yahooStationId": "29652",
      "inGroupId": "4050",
      "outGroupId": "4051"
    },
    {
      "id": "KHN-05",
      "name": "天満橋",
      "yahooStationId": "26065",
      "inGroupId": "4050",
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
    "1": 70,
    "2": 53,
    "3": 59,
    "4": 83
  }
};
