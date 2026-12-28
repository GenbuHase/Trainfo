// 名鉄津島線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_tsushima",
  "name": "名鉄津島線",
  "stationsFilePath": "src/data/lines/meitetsu_tsushima/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_tsushima/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_tsushima/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TB-01",
      "name": "須ヶ口",
      "yahooStationId": "25002",
      "inGroupId": null,
      "outGroupId": "3511"
    },
    {
      "id": "TB-02",
      "name": "甚目寺",
      "yahooStationId": "24997",
      "inGroupId": "3510",
      "outGroupId": "3511"
    },
    {
      "id": "TB-03",
      "name": "七宝",
      "yahooStationId": "24963",
      "inGroupId": "3510",
      "outGroupId": "3511"
    },
    {
      "id": "TB-04",
      "name": "木田",
      "yahooStationId": "24909",
      "inGroupId": "3510",
      "outGroupId": "3511"
    },
    {
      "id": "TB-05",
      "name": "青塚",
      "yahooStationId": "24784",
      "inGroupId": "3510",
      "outGroupId": "3511"
    },
    {
      "id": "TB-06",
      "name": "勝幡",
      "yahooStationId": "24962",
      "inGroupId": "3510",
      "outGroupId": "3511"
    },
    {
      "id": "TB-07",
      "name": "藤浪",
      "yahooStationId": "25141",
      "inGroupId": "3510",
      "outGroupId": "3511"
    },
    {
      "id": "TB-08",
      "name": "津島",
      "yahooStationId": "25039",
      "inGroupId": "3510",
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
    "1": 142,
    "2": 131,
    "3": 132,
    "4": 140,
    "5": 126,
    "6": 102,
    "7": 111
  }
};
