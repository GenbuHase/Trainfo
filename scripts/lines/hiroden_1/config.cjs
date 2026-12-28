// 広島電鉄1号線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hiroden_1",
  "name": "広島電鉄1号線",
  "stationsFilePath": "src/data/lines/hiroden_1/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hiroden_1/stationTimetables.json",
    "globalTimetable": "src/data/lines/hiroden_1/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HD1-01",
      "name": "広島駅",
      "yahooStationId": "27366",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-02",
      "name": "稲荷町",
      "yahooStationId": "27202",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-03",
      "name": "銀山町",
      "yahooStationId": "27235",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-04",
      "name": "胡町",
      "yahooStationId": "27216",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-05",
      "name": "八丁堀",
      "yahooStationId": "27351",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-06",
      "name": "立町",
      "yahooStationId": "27310",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-07",
      "name": "紙屋町東",
      "yahooStationId": "29375",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-08",
      "name": "本通",
      "yahooStationId": "27406",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-09",
      "name": "袋町",
      "yahooStationId": "27389",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-10",
      "name": "中電前",
      "yahooStationId": "27314",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-11",
      "name": "市役所前",
      "yahooStationId": "27287",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-12",
      "name": "鷹野橋",
      "yahooStationId": "27306",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-13",
      "name": "日赤病院前",
      "yahooStationId": "27368",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-14",
      "name": "広電本社前",
      "yahooStationId": "27374",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-15",
      "name": "御幸橋",
      "yahooStationId": "27421",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-16",
      "name": "皆実町六丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD1-17",
      "name": "広大附属学校前",
      "yahooStationId": "27370",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-18",
      "name": "県病院前",
      "yahooStationId": "27262",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-19",
      "name": "宇品二丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD1-20",
      "name": "宇品三丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD1-21",
      "name": "宇品四丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD1-22",
      "name": "宇品五丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD1-23",
      "name": "海岸通",
      "yahooStationId": "27228",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-24",
      "name": "元宇品口",
      "yahooStationId": "27426",
      "inGroupId": null,
      "outGroupId": "8881"
    },
    {
      "id": "HD1-25",
      "name": "広島港",
      "yahooStationId": "27208",
      "inGroupId": "8880",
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
    "1": 135,
    "2": 134,
    "3": 62,
    "4": 50,
    "5": 76,
    "6": 89,
    "7": 68,
    "8": 84,
    "9": 101,
    "10": 83,
    "11": 106,
    "12": 88,
    "13": 125,
    "14": 72,
    "15": 1800,
    "16": 1800,
    "17": 83,
    "18": 1800,
    "19": 150,
    "20": 150,
    "21": 150,
    "22": 1800,
    "23": 89,
    "24": 136
  }
};
