// 京阪京津線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "keihan_keishin",
  "name": "京阪京津線",
  "stationsFilePath": "src/data/lines/keihan_keishin/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/keihan_keishin/stationTimetables.json",
    "globalTimetable": "src/data/lines/keihan_keishin/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OT-01",
      "name": "御陵",
      "yahooStationId": "25769",
      "inGroupId": null,
      "outGroupId": "4101"
    },
    {
      "id": "OT-02",
      "name": "京阪山科",
      "yahooStationId": "25662",
      "inGroupId": "4100",
      "outGroupId": "4101"
    },
    {
      "id": "OT-03",
      "name": "四宮",
      "yahooStationId": "25685",
      "inGroupId": "4100",
      "outGroupId": "4101"
    },
    {
      "id": "OT-04",
      "name": "追分",
      "yahooStationId": "25487",
      "inGroupId": "4100",
      "outGroupId": "4101"
    },
    {
      "id": "OT-05",
      "name": "大谷",
      "yahooStationId": "25497",
      "inGroupId": "4100",
      "outGroupId": "4101"
    },
    {
      "id": "OT-06",
      "name": "上栄町",
      "yahooStationId": "25503",
      "inGroupId": "4100",
      "outGroupId": "4101"
    },
    {
      "id": "OT-07",
      "name": "びわ湖浜大津",
      "yahooStationId": "25556",
      "inGroupId": "4100",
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
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 161,
    "2": 91,
    "3": 146,
    "4": 177,
    "5": 166,
    "6": 97
  }
};
