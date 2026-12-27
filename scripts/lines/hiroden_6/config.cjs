// 広島電鉄6号線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hiroden_6",
  "name": "広島電鉄6号線",
  "stationsFilePath": "src/data/lines/hiroden_6/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hiroden_6/stationTimetables.json",
    "globalTimetable": "src/data/lines/hiroden_6/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HD6-01",
      "name": "広島駅",
      "yahooStationId": "27366",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD6-02",
      "name": "稲荷町",
      "yahooStationId": "27202",
      "inGroupId": "8880",
      "outGroupId": null
    },
    {
      "id": "HD6-03",
      "name": "銀山町",
      "yahooStationId": "27235",
      "inGroupId": "8880",
      "outGroupId": null
    },
    {
      "id": "HD6-04",
      "name": "胡町",
      "yahooStationId": "27216",
      "inGroupId": "8880",
      "outGroupId": null
    },
    {
      "id": "HD6-05",
      "name": "八丁堀",
      "yahooStationId": "27351",
      "inGroupId": "8880",
      "outGroupId": null
    },
    {
      "id": "HD6-06",
      "name": "立町",
      "yahooStationId": "27310",
      "inGroupId": "8880",
      "outGroupId": null
    },
    {
      "id": "HD6-07",
      "name": "紙屋町東",
      "yahooStationId": "29375",
      "inGroupId": "8880",
      "outGroupId": null
    },
    {
      "id": "HD6-08",
      "name": "紙屋町西",
      "yahooStationId": "29376",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD6-09",
      "name": "原爆ドーム前",
      "yahooStationId": "27263",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD6-10",
      "name": "本川町",
      "yahooStationId": "27404",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD6-11",
      "name": "十日市町",
      "yahooStationId": "27323",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD6-12",
      "name": "土橋",
      "yahooStationId": "27333",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD6-13",
      "name": "舟入町",
      "yahooStationId": "27395",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD6-14",
      "name": "舟入本町",
      "yahooStationId": "27394",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD6-15",
      "name": "舟入幸町",
      "yahooStationId": "27393",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD6-16",
      "name": "舟入川口町",
      "yahooStationId": "27392",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD6-17",
      "name": "舟入南",
      "yahooStationId": "27396",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD6-18",
      "name": "江波",
      "yahooStationId": "27215",
      "inGroupId": "8910",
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
    "7": 63,
    "8": 83,
    "9": 101,
    "10": 86,
    "11": 101,
    "12": 156,
    "13": 127,
    "14": 95,
    "15": 102,
    "16": 152,
    "17": 114
  }
};
