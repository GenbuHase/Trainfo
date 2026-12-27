// 広島電鉄3号線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hiroden_3",
  "name": "広島電鉄3号線",
  "stationsFilePath": "src/data/lines/hiroden_3/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hiroden_3/stationTimetables.json",
    "globalTimetable": "src/data/lines/hiroden_3/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HD3-01",
      "name": "広電西広島",
      "yahooStationId": "27265",
      "inGroupId": null,
      "outGroupId": "7351"
    },
    {
      "id": "HD3-02",
      "name": "福島町",
      "yahooStationId": "27387",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-03",
      "name": "西観音町",
      "yahooStationId": "27344",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-04",
      "name": "観音町",
      "yahooStationId": "27250",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-05",
      "name": "天満町",
      "yahooStationId": "27322",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-06",
      "name": "小網町",
      "yahooStationId": "27264",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-07",
      "name": "土橋",
      "yahooStationId": "27333",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-08",
      "name": "十日市町",
      "yahooStationId": "27323",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-09",
      "name": "本川町",
      "yahooStationId": "27404",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-10",
      "name": "原爆ドーム前",
      "yahooStationId": "27263",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-11",
      "name": "紙屋町西",
      "yahooStationId": "29376",
      "inGroupId": "7350",
      "outGroupId": "7351"
    },
    {
      "id": "HD3-12",
      "name": "本通",
      "yahooStationId": "27406",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-13",
      "name": "袋町",
      "yahooStationId": "27389",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-14",
      "name": "中電前",
      "yahooStationId": "27314",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-15",
      "name": "市役所前",
      "yahooStationId": "27287",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-16",
      "name": "鷹野橋",
      "yahooStationId": "27306",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-17",
      "name": "日赤病院前",
      "yahooStationId": "27368",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-18",
      "name": "広電本社前",
      "yahooStationId": "27374",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-19",
      "name": "御幸橋",
      "yahooStationId": "27421",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-20",
      "name": "皆実町六丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-21",
      "name": "広大附属学校前",
      "yahooStationId": "27370",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-22",
      "name": "県病院前",
      "yahooStationId": "27262",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD3-23",
      "name": "宇品二丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local",
    "快速": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 160,
    "2": 85,
    "3": 78,
    "4": 63,
    "5": 108,
    "6": 67,
    "7": 87,
    "8": 98,
    "9": 103,
    "10": 83,
    "11": 66,
    "12": 84,
    "13": 101,
    "14": 83,
    "15": 106,
    "16": 88,
    "17": 125,
    "18": 72,
    "19": 1800,
    "20": 1800,
    "21": 83,
    "22": 1800
  }
};
