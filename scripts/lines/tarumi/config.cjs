// 樽見鉄道樽見線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "tarumi",
  "name": "樽見鉄道樽見線",
  "stationsFilePath": "src/data/lines/tarumi/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/tarumi/stationTimetables.json",
    "globalTimetable": "src/data/lines/tarumi/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TRM-01",
      "name": "大垣",
      "yahooStationId": "24388",
      "inGroupId": null,
      "outGroupId": "5241"
    },
    {
      "id": "TRM-02",
      "name": "東大垣",
      "yahooStationId": "24542",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-03",
      "name": "横屋",
      "yahooStationId": "24610",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-04",
      "name": "十九条",
      "yahooStationId": "24474",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-05",
      "name": "美江寺",
      "yahooStationId": "24576",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-06",
      "name": "北方真桑",
      "yahooStationId": "24422",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-07",
      "name": "モレラ岐阜",
      "yahooStationId": "29572",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-08",
      "name": "糸貫",
      "yahooStationId": "24375",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-09",
      "name": "本巣",
      "yahooStationId": "24601",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-10",
      "name": "織部",
      "yahooStationId": "29384",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-11",
      "name": "木知原",
      "yahooStationId": "24443",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-12",
      "name": "谷汲口",
      "yahooStationId": "24498",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-13",
      "name": "神海",
      "yahooStationId": "24440",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-14",
      "name": "高科",
      "yahooStationId": "24490",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-15",
      "name": "鍋原",
      "yahooStationId": "24523",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-16",
      "name": "日当",
      "yahooStationId": "24555",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-17",
      "name": "高尾",
      "yahooStationId": "24489",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-18",
      "name": "水鳥",
      "yahooStationId": "24581",
      "inGroupId": "5240",
      "outGroupId": "5241"
    },
    {
      "id": "TRM-19",
      "name": "樽見",
      "yahooStationId": "24500",
      "inGroupId": "5240",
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
    "1": 259,
    "2": 181,
    "3": 106,
    "4": 195,
    "5": 290,
    "6": 182,
    "7": 93,
    "8": 262,
    "9": 131,
    "10": 255,
    "11": 131,
    "12": 168,
    "13": 150,
    "14": 132,
    "15": 187,
    "16": 204,
    "17": 193,
    "18": 198
  }
};
