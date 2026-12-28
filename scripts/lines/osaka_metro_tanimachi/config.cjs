// Osaka Metro谷町線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_tanimachi",
  "name": "Osaka Metro谷町線",
  "stationsFilePath": "src/data/lines/osaka_metro_tanimachi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_tanimachi/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_tanimachi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMT-01",
      "name": "大日",
      "yahooStationId": "26040",
      "inGroupId": null,
      "outGroupId": "4281"
    },
    {
      "id": "OMT-02",
      "name": "守口",
      "yahooStationId": "26221",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-03",
      "name": "太子橋今市",
      "yahooStationId": "26012",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-04",
      "name": "千林大宮",
      "yahooStationId": "26003",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-05",
      "name": "関目高殿",
      "yahooStationId": "26000",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-06",
      "name": "野江内代",
      "yahooStationId": "26114",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-07",
      "name": "都島",
      "yahooStationId": "26213",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-08",
      "name": "天神橋筋六丁目",
      "yahooStationId": "26061",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-09",
      "name": "中崎町",
      "yahooStationId": "26083",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-10",
      "name": "東梅田",
      "yahooStationId": "26137",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-11",
      "name": "南森町",
      "yahooStationId": "26211",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-12",
      "name": "天満橋",
      "yahooStationId": "26065",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-13",
      "name": "谷町四丁目",
      "yahooStationId": "26032",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-14",
      "name": "谷町六丁目",
      "yahooStationId": "26033",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-15",
      "name": "谷町九丁目",
      "yahooStationId": "26031",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-16",
      "name": "四天王寺前夕陽ヶ丘",
      "yahooStationId": "25969",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-17",
      "name": "天王寺",
      "yahooStationId": "26062",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-18",
      "name": "阿倍野",
      "yahooStationId": "25810",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-19",
      "name": "文の里",
      "yahooStationId": "26173",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-20",
      "name": "田辺",
      "yahooStationId": "26030",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-21",
      "name": "駒川中野",
      "yahooStationId": "25939",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-22",
      "name": "平野",
      "yahooStationId": "26158",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-23",
      "name": "喜連瓜破",
      "yahooStationId": "25920",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-24",
      "name": "出戸",
      "yahooStationId": "26067",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-25",
      "name": "長原",
      "yahooStationId": "26095",
      "inGroupId": "4280",
      "outGroupId": "4281"
    },
    {
      "id": "OMT-26",
      "name": "八尾南",
      "yahooStationId": "26227",
      "inGroupId": "4280",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 6,
  "baseSectionSeconds": {
    "1": 207,
    "2": 134,
    "3": 127,
    "4": 128,
    "5": 118,
    "6": 141,
    "7": 154,
    "8": 93,
    "9": 116,
    "10": 132,
    "11": 120,
    "12": 113,
    "13": 96,
    "14": 126,
    "15": 118,
    "16": 167,
    "17": 75,
    "18": 114,
    "19": 129,
    "20": 130,
    "21": 172,
    "22": 161,
    "23": 152,
    "24": 128,
    "25": 126
  }
};
