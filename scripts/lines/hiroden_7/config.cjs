// 広島電鉄7号線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hiroden_7",
  "name": "広島電鉄7号線",
  "stationsFilePath": "src/data/lines/hiroden_7/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hiroden_7/stationTimetables.json",
    "globalTimetable": "src/data/lines/hiroden_7/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HD7-01",
      "name": "横川駅",
      "yahooStationId": "29374",
      "inGroupId": null,
      "outGroupId": "7381"
    },
    {
      "id": "HD7-02",
      "name": "横川一丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD7-03",
      "name": "別院前",
      "yahooStationId": "27403",
      "inGroupId": null,
      "outGroupId": "7381"
    },
    {
      "id": "HD7-04",
      "name": "寺町",
      "yahooStationId": "27320",
      "inGroupId": null,
      "outGroupId": "7381"
    },
    {
      "id": "HD7-05",
      "name": "十日市町",
      "yahooStationId": "27323",
      "inGroupId": null,
      "outGroupId": "7381"
    },
    {
      "id": "HD7-06",
      "name": "本川町",
      "yahooStationId": "27404",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-07",
      "name": "原爆ドーム前",
      "yahooStationId": "27263",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-08",
      "name": "紙屋町西",
      "yahooStationId": "29376",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-09",
      "name": "本通",
      "yahooStationId": "27406",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-10",
      "name": "袋町",
      "yahooStationId": "27389",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-11",
      "name": "中電前",
      "yahooStationId": "27314",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-12",
      "name": "市役所前",
      "yahooStationId": "27287",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-13",
      "name": "鷹野橋",
      "yahooStationId": "27306",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-14",
      "name": "日赤病院前",
      "yahooStationId": "27368",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-15",
      "name": "広電本社前",
      "yahooStationId": "27374",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-16",
      "name": "御幸橋",
      "yahooStationId": "27421",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-17",
      "name": "皆実町六丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD7-18",
      "name": "広大附属学校前",
      "yahooStationId": "27370",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-19",
      "name": "県病院前",
      "yahooStationId": "27262",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-20",
      "name": "宇品二丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD7-21",
      "name": "宇品三丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD7-22",
      "name": "宇品四丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD7-23",
      "name": "宇品五丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD7-24",
      "name": "海岸通",
      "yahooStationId": "27228",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-25",
      "name": "元宇品口",
      "yahooStationId": "27426",
      "inGroupId": "7380",
      "outGroupId": "7381"
    },
    {
      "id": "HD7-26",
      "name": "広島港",
      "yahooStationId": "27208",
      "inGroupId": "7380",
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
    "1": 1800,
    "2": 1800,
    "3": 102,
    "4": 119,
    "5": 97,
    "6": 103,
    "7": 83,
    "8": 66,
    "9": 84,
    "10": 101,
    "11": 83,
    "12": 106,
    "13": 88,
    "14": 125,
    "15": 72,
    "16": 1800,
    "17": 1800,
    "18": 83,
    "19": 1800,
    "20": 150,
    "21": 150,
    "22": 150,
    "23": 1800,
    "24": 89,
    "25": 136
  }
};
