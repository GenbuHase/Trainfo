// 名鉄竹鼻線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_takehana",
  "name": "名鉄竹鼻線",
  "stationsFilePath": "src/data/lines/meitetsu_takehana/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_takehana/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_takehana/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TH-01",
      "name": "笠松",
      "yahooStationId": "24400",
      "inGroupId": null,
      "outGroupId": "3481"
    },
    {
      "id": "TH-02",
      "name": "西笠松",
      "yahooStationId": "24525",
      "inGroupId": "3480",
      "outGroupId": "3481"
    },
    {
      "id": "TH-03",
      "name": "柳津",
      "yahooStationId": "24605",
      "inGroupId": "3480",
      "outGroupId": "3481"
    },
    {
      "id": "TH-04",
      "name": "南宿",
      "yahooStationId": "24583",
      "inGroupId": "3480",
      "outGroupId": "3481"
    },
    {
      "id": "TH-05",
      "name": "須賀",
      "yahooStationId": "24477",
      "inGroupId": "3480",
      "outGroupId": "3481"
    },
    {
      "id": "TH-06",
      "name": "不破一色",
      "yahooStationId": "24562",
      "inGroupId": "3480",
      "outGroupId": "3481"
    },
    {
      "id": "TH-07",
      "name": "竹鼻",
      "yahooStationId": "24495",
      "inGroupId": "3480",
      "outGroupId": "3481"
    },
    {
      "id": "TH-08",
      "name": "羽島市役所前",
      "yahooStationId": "24534",
      "inGroupId": "3480",
      "outGroupId": "3481"
    },
    {
      "id": "TH-09",
      "name": "江吉良",
      "yahooStationId": "24386",
      "inGroupId": "3480",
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
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 76,
    "2": 132,
    "3": 160,
    "4": 82,
    "5": 76,
    "6": 125,
    "7": 72,
    "8": 70
  }
};
