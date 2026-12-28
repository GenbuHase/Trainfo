// わたらせ渓谷鐵道わたらせ渓谷線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "watarase_keikoku",
  "name": "わたらせ渓谷鐵道わたらせ渓谷線",
  "stationsFilePath": "src/data/lines/watarase_keikoku/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/watarase_keikoku/stationTimetables.json",
    "globalTimetable": "src/data/lines/watarase_keikoku/globalTimetable.json"
  },
  "stations": [
    {
      "id": "WK-01",
      "name": "桐生",
      "yahooStationId": "21874",
      "inGroupId": null,
      "outGroupId": "4721"
    },
    {
      "id": "WK-02",
      "name": "下新田",
      "yahooStationId": "21894",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-03",
      "name": "相老",
      "yahooStationId": "21839",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-04",
      "name": "運動公園",
      "yahooStationId": "21853",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-05",
      "name": "大間々",
      "yahooStationId": "21858",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-06",
      "name": "上神梅",
      "yahooStationId": "21866",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-07",
      "name": "本宿",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "WK-08",
      "name": "水沼",
      "yahooStationId": "21951",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-09",
      "name": "花輪",
      "yahooStationId": "21936",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-10",
      "name": "中野",
      "yahooStationId": "21920",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-11",
      "name": "小中",
      "yahooStationId": "21883",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-12",
      "name": "神戸",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "WK-13",
      "name": "沢入",
      "yahooStationId": "21912",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-14",
      "name": "原向",
      "yahooStationId": "21814",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-15",
      "name": "通洞",
      "yahooStationId": "21792",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-16",
      "name": "足尾",
      "yahooStationId": "21726",
      "inGroupId": "4720",
      "outGroupId": "4721"
    },
    {
      "id": "WK-17",
      "name": "間藤",
      "yahooStationId": "21822",
      "inGroupId": "4720",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "トロッコ": "rapid",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 182,
    "2": 121,
    "3": 135,
    "4": 272,
    "5": 430,
    "6": 150,
    "7": 273,
    "8": 366,
    "9": 109,
    "10": 238,
    "11": 182,
    "12": 590,
    "13": 467,
    "14": 284,
    "15": 107,
    "16": 144
  }
};
