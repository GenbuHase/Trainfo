// ポートライナー Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kobe_portliner",
  "name": "ポートライナー",
  "stationsFilePath": "src/data/lines/kobe_portliner/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kobe_portliner/stationTimetables.json",
    "globalTimetable": "src/data/lines/kobe_portliner/globalTimetable.json"
  },
  "stations": [
    {
      "id": "PL-01",
      "name": "三宮",
      "yahooStationId": "29086",
      "inGroupId": null,
      "outGroupId": "5891"
    },
    {
      "id": "PL-02",
      "name": "貿易センター",
      "yahooStationId": "26546",
      "inGroupId": "5890",
      "outGroupId": "5891"
    },
    {
      "id": "PL-03",
      "name": "ポートターミナル",
      "yahooStationId": "26547",
      "inGroupId": "5890",
      "outGroupId": "5891"
    },
    {
      "id": "PL-04",
      "name": "中公園",
      "yahooStationId": "26463",
      "inGroupId": "5890",
      "outGroupId": "5891"
    },
    {
      "id": "PL-05",
      "name": "みなとじま",
      "yahooStationId": "26393",
      "inGroupId": "5890",
      "outGroupId": "5891"
    },
    {
      "id": "PL-06",
      "name": "市民広場",
      "yahooStationId": "26392",
      "inGroupId": "5890",
      "outGroupId": "5891"
    },
    {
      "id": "PL-07",
      "name": "医療センター",
      "yahooStationId": "29557",
      "inGroupId": "5890",
      "outGroupId": "5891"
    },
    {
      "id": "PL-08",
      "name": "計算科学センター",
      "yahooStationId": "29558",
      "inGroupId": "5890",
      "outGroupId": "5891"
    },
    {
      "id": "PL-09",
      "name": "神戸空港",
      "yahooStationId": "29559",
      "inGroupId": "5890",
      "outGroupId": null
    },
    {
      "id": "PL-10",
      "name": "北埠頭",
      "yahooStationId": "26333",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "PL-11",
      "name": "中埠頭",
      "yahooStationId": "26464",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "PL-12",
      "name": "南公園",
      "yahooStationId": "26566",
      "inGroupId": "5901",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 90,
    "2": 113,
    "3": 121,
    "4": 76,
    "5": 74,
    "6": 99,
    "7": 84,
    "8": 221,
    "9": 427,
    "10": 74,
    "11": 75
  }
};
