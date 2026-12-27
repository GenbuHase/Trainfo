// 神戸電鉄有馬線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "shintetsu_arima",
  "name": "神戸電鉄有馬線",
  "stationsFilePath": "src/data/lines/shintetsu_arima/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/shintetsu_arima/stationTimetables.json",
    "globalTimetable": "src/data/lines/shintetsu_arima/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KB-01",
      "name": "湊川",
      "yahooStationId": "26563",
      "inGroupId": null,
      "outGroupId": "5821"
    },
    {
      "id": "KB-02",
      "name": "長田",
      "yahooStationId": "26469",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-03",
      "name": "丸山",
      "yahooStationId": "26552",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-04",
      "name": "鵯越",
      "yahooStationId": "26525",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-05",
      "name": "鈴蘭台",
      "yahooStationId": "26408",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-06",
      "name": "北鈴蘭台",
      "yahooStationId": "26332",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-07",
      "name": "山の街",
      "yahooStationId": "26583",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-08",
      "name": "箕谷",
      "yahooStationId": "26568",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-09",
      "name": "谷上",
      "yahooStationId": "26442",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-10",
      "name": "花山",
      "yahooStationId": "26502",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-11",
      "name": "大池",
      "yahooStationId": "26296",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-12",
      "name": "神鉄六甲",
      "yahooStationId": "26404",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-13",
      "name": "唐櫃台",
      "yahooStationId": "26323",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-14",
      "name": "有馬口",
      "yahooStationId": "26266",
      "inGroupId": "5820",
      "outGroupId": "5821"
    },
    {
      "id": "KB-15",
      "name": "有馬温泉",
      "yahooStationId": "26265",
      "inGroupId": "5820",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "準急": "semi_exp",
    "急行": "express",
    "特快速": "special_rapid",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 155,
    "2": 83,
    "3": 94,
    "4": 321,
    "5": 178,
    "6": 94,
    "7": 128,
    "8": 155,
    "9": 170,
    "10": 166,
    "11": 96,
    "12": 87,
    "13": 118,
    "14": 225
  }
};
