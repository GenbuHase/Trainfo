// 阪急宝塚本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hankyu_takarazuka",
  "name": "阪急宝塚本線",
  "stationsFilePath": "src/data/lines/hankyu_takarazuka/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hankyu_takarazuka/stationTimetables.json",
    "globalTimetable": "src/data/lines/hankyu_takarazuka/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HKT-01",
      "name": "大阪梅田",
      "yahooStationId": "25848",
      "inGroupId": null,
      "outGroupId": "4181"
    },
    {
      "id": "HKT-02",
      "name": "中津",
      "yahooStationId": "26084",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-03",
      "name": "十三",
      "yahooStationId": "25985",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-04",
      "name": "三国",
      "yahooStationId": "26194",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-05",
      "name": "庄内",
      "yahooStationId": "25960",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-06",
      "name": "服部天神",
      "yahooStationId": "26119",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-07",
      "name": "曽根",
      "yahooStationId": "26010",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-08",
      "name": "岡町",
      "yahooStationId": "25863",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-09",
      "name": "豊中",
      "yahooStationId": "26076",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-10",
      "name": "蛍池",
      "yahooStationId": "26181",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-11",
      "name": "石橋阪大前",
      "yahooStationId": "25824",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-12",
      "name": "池田",
      "yahooStationId": "25819",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-13",
      "name": "川西能勢口",
      "yahooStationId": "26326",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-14",
      "name": "雲雀丘花屋敷",
      "yahooStationId": "26523",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-15",
      "name": "山本",
      "yahooStationId": "26584",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-16",
      "name": "中山観音",
      "yahooStationId": "26466",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-17",
      "name": "売布神社",
      "yahooStationId": "26573",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-18",
      "name": "清荒神",
      "yahooStationId": "26337",
      "inGroupId": "4180",
      "outGroupId": "4181"
    },
    {
      "id": "HKT-19",
      "name": "宝塚",
      "yahooStationId": "26427",
      "inGroupId": "4180",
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
    "3": 135,
    "4": 117,
    "5": 107,
    "6": 93,
    "7": 76,
    "8": 83,
    "9": 98,
    "10": 118,
    "11": 162,
    "12": 97,
    "13": 85,
    "14": 107,
    "15": 128,
    "16": 74,
    "17": 77,
    "18": 96
  }
};
