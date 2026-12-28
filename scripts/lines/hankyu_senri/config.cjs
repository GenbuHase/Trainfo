// 阪急千里線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_senri",
  "name": "阪急千里線",
  "stationsFilePath": "src/data/lines/hankyu_senri/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_senri/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_senri/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKS-01",
      "name": "天神橋筋六丁目",
      "yahooStationId": "26061",
      "inGroupId": null,
      "outGroupId": "4211"
    },
    {
      "id": "HKS-02",
      "name": "柴島",
      "yahooStationId": "25926",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-03",
      "name": "淡路",
      "yahooStationId": "25816",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-04",
      "name": "下新庄",
      "yahooStationId": "25973",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-05",
      "name": "吹田",
      "yahooStationId": "25987",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-06",
      "name": "豊津",
      "yahooStationId": "26075",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-07",
      "name": "関大前",
      "yahooStationId": "25894",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-08",
      "name": "千里山",
      "yahooStationId": "26007",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-09",
      "name": "南千里",
      "yahooStationId": "26208",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-10",
      "name": "山田",
      "yahooStationId": "26229",
      "inGroupId": "4210",
      "outGroupId": "4211"
    },
    {
      "id": "HKS-11",
      "name": "北千里",
      "yahooStationId": "25911",
      "inGroupId": "4210",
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
  "defaultCars": 8,
  "baseSectionSeconds": {
    "1": 145,
    "2": 100,
    "3": 73,
    "4": 113,
    "5": 77,
    "6": 72,
    "7": 77,
    "8": 113,
    "9": 109,
    "10": 130
  }
};
