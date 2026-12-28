// 広島電鉄8号線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "hiroden_8",
  "name": "広島電鉄8号線",
  "stationsFilePath": "src/data/lines/hiroden_8/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/hiroden_8/stationTimetables.json",
    "globalTimetable": "src/data/lines/hiroden_8/globalTimetable.json"
  },
  "stations": [
    {
      "id": "HD8-01",
      "name": "横川駅",
      "yahooStationId": "29374",
      "inGroupId": null,
      "outGroupId": "7391"
    },
    {
      "id": "HD8-02",
      "name": "横川一丁目",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD8-03",
      "name": "別院前",
      "yahooStationId": "27403",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD8-04",
      "name": "寺町",
      "yahooStationId": "27320",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "HD8-05",
      "name": "十日市町",
      "yahooStationId": "27323",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD8-06",
      "name": "土橋",
      "yahooStationId": "27333",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD8-07",
      "name": "舟入町",
      "yahooStationId": "27395",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD8-08",
      "name": "舟入本町",
      "yahooStationId": "27394",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD8-09",
      "name": "舟入幸町",
      "yahooStationId": "27393",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD8-10",
      "name": "舟入川口町",
      "yahooStationId": "27392",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD8-11",
      "name": "舟入南",
      "yahooStationId": "27396",
      "inGroupId": null,
      "outGroupId": "8911"
    },
    {
      "id": "HD8-12",
      "name": "江波",
      "yahooStationId": "27215",
      "inGroupId": "7390",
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
    "5": 111,
    "6": 156,
    "7": 127,
    "8": 95,
    "9": 102,
    "10": 152,
    "11": 114
  }
};
