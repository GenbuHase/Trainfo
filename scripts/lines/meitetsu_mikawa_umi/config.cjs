// 名鉄三河線（海線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_mikawa_umi",
  "name": "名鉄三河線（海線）",
  "stationsFilePath": "src/data/lines/meitetsu_mikawa_umi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_mikawa_umi/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_mikawa_umi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "MU-01",
      "name": "知立",
      "yahooStationId": "25037",
      "inGroupId": null,
      "outGroupId": "3641"
    },
    {
      "id": "MU-02",
      "name": "重原",
      "yahooStationId": "24966",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-03",
      "name": "刈谷",
      "yahooStationId": "24892",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-04",
      "name": "刈谷市",
      "yahooStationId": "24893",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-05",
      "name": "小垣江",
      "yahooStationId": "24853",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-06",
      "name": "吉浜",
      "yahooStationId": "25236",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-07",
      "name": "三河高浜",
      "yahooStationId": "25186",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-08",
      "name": "高浜港",
      "yahooStationId": "25016",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-09",
      "name": "北新川",
      "yahooStationId": "24906",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-10",
      "name": "新川町",
      "yahooStationId": "24982",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-11",
      "name": "碧南中央",
      "yahooStationId": "25155",
      "inGroupId": "3640",
      "outGroupId": "3641"
    },
    {
      "id": "MU-12",
      "name": "碧南",
      "yahooStationId": "25154",
      "inGroupId": "3640",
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
    "1": 141,
    "2": 116,
    "3": 120,
    "4": 170,
    "5": 149,
    "6": 134,
    "7": 90,
    "8": 130,
    "9": 92,
    "10": 90,
    "11": 120
  }
};
