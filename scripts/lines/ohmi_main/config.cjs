// 近江鉄道本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "ohmi_main",
  "name": "近江鉄道本線",
  "stationsFilePath": "src/data/lines/ohmi_main/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/ohmi_main/stationTimetables.json",
    "globalTimetable": "src/data/lines/ohmi_main/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OHM-01",
      "name": "米原",
      "yahooStationId": "25565",
      "inGroupId": null,
      "outGroupId": "5481"
    },
    {
      "id": "OHM-02",
      "name": "フジテック前",
      "yahooStationId": "29566",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-03",
      "name": "鳥居本",
      "yahooStationId": "25548",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-04",
      "name": "彦根",
      "yahooStationId": "25558",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-05",
      "name": "ひこね芹川",
      "yahooStationId": "29670",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-06",
      "name": "彦根口",
      "yahooStationId": "25559",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-07",
      "name": "高宮",
      "yahooStationId": "25538",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-08",
      "name": "尼子",
      "yahooStationId": "25478",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-09",
      "name": "豊郷",
      "yahooStationId": "25546",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-10",
      "name": "愛知川",
      "yahooStationId": "25486",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-11",
      "name": "五箇荘",
      "yahooStationId": "25521",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-12",
      "name": "河辺の森",
      "yahooStationId": "29489",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-13",
      "name": "八日市",
      "yahooStationId": "25580",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-14",
      "name": "長谷野",
      "yahooStationId": "25550",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-15",
      "name": "大学前",
      "yahooStationId": "25542",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-16",
      "name": "京セラ前",
      "yahooStationId": "25509",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-17",
      "name": "桜川",
      "yahooStationId": "25524",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-18",
      "name": "朝日大塚",
      "yahooStationId": "25472",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-19",
      "name": "朝日野",
      "yahooStationId": "25473",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-20",
      "name": "日野",
      "yahooStationId": "25560",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-21",
      "name": "水口松尾",
      "yahooStationId": "25573",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-22",
      "name": "水口",
      "yahooStationId": "25570",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-23",
      "name": "水口石橋",
      "yahooStationId": "25571",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-24",
      "name": "水口城南",
      "yahooStationId": "25572",
      "inGroupId": "5480",
      "outGroupId": "5481"
    },
    {
      "id": "OHM-25",
      "name": "貴生川",
      "yahooStationId": "25512",
      "inGroupId": "5480",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "快速": "rapid"
  },
  "defaultTrainType": "local",
  "defaultCars": 2,
  "baseSectionSeconds": {
    "1": 218,
    "2": 120,
    "3": 217,
    "4": 122,
    "5": 98,
    "6": 202,
    "7": 265,
    "8": 220,
    "9": 272,
    "10": 265,
    "11": 210,
    "12": 224,
    "13": 212,
    "14": 103,
    "15": 152,
    "16": 134,
    "17": 167,
    "18": 232,
    "19": 237,
    "20": 424,
    "21": 118,
    "22": 83,
    "23": 75,
    "24": 203
  }
};
