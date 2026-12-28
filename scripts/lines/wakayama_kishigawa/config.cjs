// 和歌山電鐵貴志川線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "wakayama_kishigawa",
  "name": "和歌山電鐵貴志川線",
  "stationsFilePath": "src/data/lines/wakayama_kishigawa/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/wakayama_kishigawa/stationTimetables.json",
    "globalTimetable": "src/data/lines/wakayama_kishigawa/globalTimetable.json"
  },
  "stations": [
    {
      "id": "WKG-01",
      "name": "和歌山",
      "yahooStationId": "26839",
      "inGroupId": null,
      "outGroupId": "6941"
    },
    {
      "id": "WKG-02",
      "name": "田中口",
      "yahooStationId": "26802",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-03",
      "name": "日前宮",
      "yahooStationId": "26817",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-04",
      "name": "神前",
      "yahooStationId": "26774",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-05",
      "name": "竈山",
      "yahooStationId": "26734",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-06",
      "name": "交通センター前",
      "yahooStationId": "29267",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-07",
      "name": "岡崎前",
      "yahooStationId": "26729",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-08",
      "name": "吉礼",
      "yahooStationId": "26768",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-09",
      "name": "伊太祈曽",
      "yahooStationId": "26719",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-10",
      "name": "山東",
      "yahooStationId": "26783",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-11",
      "name": "大池遊園",
      "yahooStationId": "26727",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-12",
      "name": "西山口",
      "yahooStationId": "26816",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-13",
      "name": "甘露寺前",
      "yahooStationId": "26738",
      "inGroupId": "6940",
      "outGroupId": "6941"
    },
    {
      "id": "WKG-14",
      "name": "貴志",
      "yahooStationId": "26763",
      "inGroupId": "6940",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 85,
    "2": 107,
    "3": 180,
    "4": 95,
    "5": 136,
    "6": 90,
    "7": 130,
    "8": 169,
    "9": 132,
    "10": 243,
    "11": 103,
    "12": 130,
    "13": 134
  }
};
