// 叡山電鉄鞍馬線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "eiden_kurama",
  "name": "叡山電鉄鞍馬線",
  "stationsFilePath": "src/data/lines/eiden_kurama/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/eiden_kurama/stationTimetables.json",
    "globalTimetable": "src/data/lines/eiden_kurama/globalTimetable.json"
  },
  "stations": [
    {
      "id": "EDK-01",
      "name": "宝ケ池",
      "yahooStationId": "25700",
      "inGroupId": null,
      "outGroupId": "5531"
    },
    {
      "id": "EDK-02",
      "name": "八幡前",
      "yahooStationId": "25744",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-03",
      "name": "岩倉",
      "yahooStationId": "25599",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-04",
      "name": "木野",
      "yahooStationId": "25645",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-05",
      "name": "京都精華大前",
      "yahooStationId": "25637",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-06",
      "name": "二軒茶屋",
      "yahooStationId": "25734",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-07",
      "name": "市原",
      "yahooStationId": "25596",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-08",
      "name": "二ノ瀬",
      "yahooStationId": "25741",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-09",
      "name": "貴船口",
      "yahooStationId": "25646",
      "inGroupId": "5530",
      "outGroupId": "5531"
    },
    {
      "id": "EDK-10",
      "name": "鞍馬",
      "yahooStationId": "25655",
      "inGroupId": "5530",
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
    "1": 143,
    "2": 121,
    "3": 144,
    "4": 118,
    "5": 101,
    "6": 178,
    "7": 161,
    "8": 142,
    "9": 164
  }
};
