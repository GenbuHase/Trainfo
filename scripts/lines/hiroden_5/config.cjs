// 広島電鉄5号線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hiroden_5",
  "name": "広島電鉄5号線",
  "stationsFilePath": "src/data/lines/hiroden_5/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hiroden_5/stationTimetables.json",
    "globalTimetable": "src/data/lines/hiroden_5/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HD5-01",
      "name": "広島駅",
      "yahooStationId": "27366",
      "inGroupId": null,
      "outGroupId": "8901"
    },
    {
      "id": "HD5-02",
      "name": "稲荷町",
      "yahooStationId": "27202",
      "inGroupId": "8900",
      "outGroupId": "8901"
    },
    {
      "id": "HD5-03",
      "name": "松川町",
      "yahooStationId": "29550",
      "inGroupId": "8900",
      "outGroupId": "8901"
    },
    {
      "id": "HD5-04",
      "name": "比治山下",
      "yahooStationId": "27360",
      "inGroupId": "8900",
      "outGroupId": "8901"
    },
    {
      "id": "HD5-05",
      "name": "比治山橋",
      "yahooStationId": "27361",
      "inGroupId": "8900",
      "outGroupId": "8901"
    },
    {
      "id": "HD5-06",
      "name": "南区役所前",
      "yahooStationId": "27413",
      "inGroupId": "8900",
      "outGroupId": "8901"
    },
    {
      "id": "HD5-07",
      "name": "皆実町二丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-08",
      "name": "皆実町六丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-09",
      "name": "広大附属学校前",
      "yahooStationId": "27370",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-10",
      "name": "県病院前",
      "yahooStationId": "27262",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-11",
      "name": "宇品二丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-12",
      "name": "宇品三丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-13",
      "name": "宇品四丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-14",
      "name": "宇品五丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-15",
      "name": "海岸通",
      "yahooStationId": "27228",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-16",
      "name": "元宇品口",
      "yahooStationId": "27426",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD5-17",
      "name": "広島港",
      "yahooStationId": "27208",
      "inGroupId": "8900",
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
    "2": 80,
    "3": 131,
    "4": 125,
    "5": 85,
    "6": 1800,
    "7": 150,
    "8": 1800,
    "9": 83,
    "10": 1800,
    "11": 150,
    "12": 150,
    "13": 150,
    "14": 1800,
    "15": 89,
    "16": 136
  }
};
