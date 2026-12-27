// 名鉄常滑線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "meitetsu_tokoname",
  "name": "名鉄常滑線",
  "stationsFilePath": "src/data/lines/meitetsu_tokoname/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/meitetsu_tokoname/stationTimetables.json",
    "globalTimetable": "src/data/lines/meitetsu_tokoname/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TA-01",
      "name": "神宮前",
      "yahooStationId": "24999",
      "inGroupId": null,
      "outGroupId": "3581"
    },
    {
      "id": "TA-02",
      "name": "豊田本町",
      "yahooStationId": "25062",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-03",
      "name": "道徳",
      "yahooStationId": "25065",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-04",
      "name": "大江",
      "yahooStationId": "24840",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-05",
      "name": "大同町",
      "yahooStationId": "25029",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-06",
      "name": "柴田",
      "yahooStationId": "24969",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-07",
      "name": "名和",
      "yahooStationId": "25084",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-08",
      "name": "聚楽園",
      "yahooStationId": "24959",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-09",
      "name": "新日鉄前",
      "yahooStationId": "24991",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-10",
      "name": "太田川",
      "yahooStationId": "24845",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-11",
      "name": "尾張横須賀",
      "yahooStationId": "24866",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-12",
      "name": "寺本",
      "yahooStationId": "25044",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-13",
      "name": "朝倉",
      "yahooStationId": "24789",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-14",
      "name": "古見",
      "yahooStationId": "24938",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-15",
      "name": "長浦",
      "yahooStationId": "25074",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-16",
      "name": "日長",
      "yahooStationId": "25125",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-17",
      "name": "新舞子",
      "yahooStationId": "24992",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-18",
      "name": "大野町",
      "yahooStationId": "24847",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-19",
      "name": "西ノ口",
      "yahooStationId": "25095",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-20",
      "name": "蒲池",
      "yahooStationId": "24879",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-21",
      "name": "榎戸",
      "yahooStationId": "24837",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-22",
      "name": "多屋",
      "yahooStationId": "25027",
      "inGroupId": "3580",
      "outGroupId": "3581"
    },
    {
      "id": "TA-23",
      "name": "常滑",
      "yahooStationId": "25053",
      "inGroupId": "3580",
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
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 110,
    "2": 78,
    "3": 111,
    "4": 119,
    "5": 78,
    "6": 107,
    "7": 159,
    "8": 82,
    "9": 131,
    "10": 106,
    "11": 118,
    "12": 106,
    "13": 77,
    "14": 109,
    "15": 169,
    "16": 111,
    "17": 123,
    "18": 99,
    "19": 87,
    "20": 99,
    "21": 87,
    "22": 71
  }
};
