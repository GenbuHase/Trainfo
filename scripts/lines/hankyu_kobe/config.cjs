// 阪急神戸本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_kobe",
  "name": "阪急神戸本線",
  "stationsFilePath": "src/data/lines/hankyu_kobe/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_kobe/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_kobe/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HK-01",
      "name": "大阪梅田",
      "yahooStationId": "25848",
      "inGroupId": null,
      "outGroupId": "4121"
    },
    {
      "id": "HK-02",
      "name": "中津",
      "yahooStationId": "26084",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-03",
      "name": "十三",
      "yahooStationId": "25985",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-04",
      "name": "神崎川",
      "yahooStationId": "25893",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-05",
      "name": "園田",
      "yahooStationId": "26422",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-06",
      "name": "塚口",
      "yahooStationId": "26450",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-07",
      "name": "武庫之荘",
      "yahooStationId": "26571",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-08",
      "name": "西宮北口",
      "yahooStationId": "26488",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-09",
      "name": "夙川",
      "yahooStationId": "26386",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-10",
      "name": "芦屋川",
      "yahooStationId": "26256",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-11",
      "name": "岡本",
      "yahooStationId": "26306",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-12",
      "name": "御影",
      "yahooStationId": "26555",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-13",
      "name": "六甲",
      "yahooStationId": "26590",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-14",
      "name": "王子公園",
      "yahooStationId": "26295",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-15",
      "name": "春日野道",
      "yahooStationId": "26316",
      "inGroupId": "4120",
      "outGroupId": "4121"
    },
    {
      "id": "HK-16",
      "name": "神戸三宮",
      "yahooStationId": "29721",
      "inGroupId": "4120",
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
    "1": 68,
    "2": 112,
    "3": 116,
    "4": 207,
    "5": 194,
    "6": 147,
    "7": 220,
    "8": 180,
    "9": 175,
    "10": 164,
    "11": 152,
    "12": 126,
    "13": 130,
    "14": 108,
    "15": 117
  }
};
