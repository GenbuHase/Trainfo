// 神戸市営地下鉄海岸線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kobe_kaigan",
  "name": "神戸市営地下鉄海岸線",
  "stationsFilePath": "src/data/lines/kobe_kaigan/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kobe_kaigan/stationTimetables.json",
    "globalTimetable": "src/data/lines/kobe_kaigan/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KBK-01",
      "name": "三宮・花時計前",
      "yahooStationId": "29366",
      "inGroupId": null,
      "outGroupId": "5871"
    },
    {
      "id": "KBK-02",
      "name": "旧居留地・大丸前",
      "yahooStationId": "29365",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-03",
      "name": "みなと元町",
      "yahooStationId": "29364",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-04",
      "name": "ハーバーランド",
      "yahooStationId": "29363",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-05",
      "name": "中央市場前",
      "yahooStationId": "29362",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-06",
      "name": "和田岬",
      "yahooStationId": "26592",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-07",
      "name": "御崎公園",
      "yahooStationId": "29361",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-08",
      "name": "苅藻",
      "yahooStationId": "29360",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-09",
      "name": "駒ヶ林",
      "yahooStationId": "29359",
      "inGroupId": "5870",
      "outGroupId": "5871"
    },
    {
      "id": "KBK-10",
      "name": "新長田",
      "yahooStationId": "26405",
      "inGroupId": "5870",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 79,
    "2": 103,
    "3": 110,
    "4": 170,
    "5": 108,
    "6": 130,
    "7": 105,
    "8": 98,
    "9": 90
  }
};
