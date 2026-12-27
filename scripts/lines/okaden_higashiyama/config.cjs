// 岡山電気軌道東山本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "okaden_higashiyama",
  "name": "岡山電気軌道東山本線",
  "stationsFilePath": "src/data/lines/okaden_higashiyama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/okaden_higashiyama/stationTimetables.json",
    "globalTimetable": "src/data/lines/okaden_higashiyama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OKH-01",
      "name": "岡山駅前",
      "yahooStationId": "27052",
      "inGroupId": null,
      "outGroupId": "6021"
    },
    {
      "id": "OKH-02",
      "name": "西川緑道公園",
      "yahooStationId": "27126",
      "inGroupId": "6020",
      "outGroupId": "6021"
    },
    {
      "id": "OKH-03",
      "name": "柳川",
      "yahooStationId": "27179",
      "inGroupId": "6020",
      "outGroupId": "6021"
    },
    {
      "id": "OKH-04",
      "name": "城下",
      "yahooStationId": "27089",
      "inGroupId": "6020",
      "outGroupId": "6021"
    },
    {
      "id": "OKH-05",
      "name": "県庁通り",
      "yahooStationId": "27076",
      "inGroupId": "6020",
      "outGroupId": "6021"
    },
    {
      "id": "OKH-06",
      "name": "西大寺町・岡山芸術創造劇場ハレノワ前",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "OKH-07",
      "name": "小橋",
      "yahooStationId": "27079",
      "inGroupId": "6020",
      "outGroupId": "6021"
    },
    {
      "id": "OKH-08",
      "name": "中納言",
      "yahooStationId": "27109",
      "inGroupId": "6020",
      "outGroupId": "6021"
    },
    {
      "id": "OKH-09",
      "name": "門田屋敷",
      "yahooStationId": "27061",
      "inGroupId": "6020",
      "outGroupId": "6021"
    },
    {
      "id": "OKH-10",
      "name": "東山・おかでんミュージアム駅",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 83,
    "2": 84,
    "3": 113,
    "4": 107,
    "5": 1800,
    "6": 1800,
    "7": 54,
    "8": 70,
    "9": 1800
  }
};
