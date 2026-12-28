// 名鉄三河線（山線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_mikawa_yama",
  "name": "名鉄三河線（山線）",
  "stationsFilePath": "src/data/lines/meitetsu_mikawa_yama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_mikawa_yama/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_mikawa_yama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "MY-01",
      "name": "知立",
      "yahooStationId": "25037",
      "inGroupId": null,
      "outGroupId": "3630"
    },
    {
      "id": "MY-02",
      "name": "三河知立",
      "yahooStationId": "25188",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-03",
      "name": "三河八橋",
      "yahooStationId": "25197",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-04",
      "name": "若林",
      "yahooStationId": "25241",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-05",
      "name": "竹村",
      "yahooStationId": "25021",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-06",
      "name": "土橋",
      "yahooStationId": "25040",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-07",
      "name": "上挙母",
      "yahooStationId": "24831",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-08",
      "name": "豊田市",
      "yahooStationId": "25061",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-09",
      "name": "梅坪",
      "yahooStationId": "24830",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-10",
      "name": "越戸",
      "yahooStationId": "24932",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-11",
      "name": "平戸橋",
      "yahooStationId": "25129",
      "inGroupId": "3631",
      "outGroupId": "3630"
    },
    {
      "id": "MY-12",
      "name": "猿投",
      "yahooStationId": "24955",
      "inGroupId": "3631",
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
    "1": 110,
    "2": 157,
    "3": 176,
    "4": 166,
    "5": 175,
    "6": 192,
    "7": 133,
    "8": 119,
    "9": 137,
    "10": 81,
    "11": 86
  }
};
