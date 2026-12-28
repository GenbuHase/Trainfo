// 名鉄尾西線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_bisai",
  "name": "名鉄尾西線",
  "stationsFilePath": "src/data/lines/meitetsu_bisai/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_bisai/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_bisai/globalTimetable.json"
  },
  "stations": [
    {
      "id": "BS-01",
      "name": "弥富",
      "yahooStationId": "25227",
      "inGroupId": null,
      "outGroupId": "3491"
    },
    {
      "id": "BS-02",
      "name": "五ノ三",
      "yahooStationId": "24942",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-03",
      "name": "佐屋",
      "yahooStationId": "24956",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-04",
      "name": "日比野",
      "yahooStationId": "25126",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-05",
      "name": "津島",
      "yahooStationId": "25039",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-06",
      "name": "町方",
      "yahooStationId": "25165",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-07",
      "name": "六輪",
      "yahooStationId": "25240",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-08",
      "name": "渕高",
      "yahooStationId": "25148",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-09",
      "name": "丸渕",
      "yahooStationId": "25170",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-10",
      "name": "上丸渕",
      "yahooStationId": "24887",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-11",
      "name": "森上",
      "yahooStationId": "25219",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-12",
      "name": "山崎",
      "yahooStationId": "25232",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-13",
      "name": "玉野",
      "yahooStationId": "25025",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-14",
      "name": "萩原",
      "yahooStationId": "25104",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-15",
      "name": "二子",
      "yahooStationId": "25145",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-16",
      "name": "苅安賀",
      "yahooStationId": "24894",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-17",
      "name": "観音寺",
      "yahooStationId": "24896",
      "inGroupId": "3490",
      "outGroupId": "3491"
    },
    {
      "id": "BS-18",
      "name": "名鉄一宮",
      "yahooStationId": "24978",
      "inGroupId": "3490",
      "outGroupId": null
    },
    {
      "id": "BS-19",
      "name": "西一宮",
      "yahooStationId": "25087",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "BS-20",
      "name": "開明",
      "yahooStationId": "24867",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "BS-21",
      "name": "奥町",
      "yahooStationId": "24856",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "BS-22",
      "name": "玉ノ井",
      "yahooStationId": "25026",
      "inGroupId": "3500",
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
    "1": 159,
    "2": 149,
    "3": 158,
    "4": 126,
    "5": 107,
    "6": 112,
    "7": 106,
    "8": 85,
    "9": 108,
    "10": 118,
    "11": 88,
    "12": 107,
    "13": 119,
    "14": 91,
    "15": 97,
    "16": 77,
    "17": 128,
    "18": 70,
    "19": 157,
    "20": 106,
    "21": 100
  }
};
