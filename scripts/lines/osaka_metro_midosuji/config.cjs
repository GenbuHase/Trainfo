// Osaka Metro御堂筋線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "osaka_metro_midosuji",
  "name": "Osaka Metro御堂筋線",
  "stationsFilePath": "src/data/lines/osaka_metro_midosuji/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/osaka_metro_midosuji/stationTimetables.json",
    "globalTimetable": "src/data/lines/osaka_metro_midosuji/globalTimetable.json"
  },
  "stations": [
    {
      "id": "OMM-01",
      "name": "江坂",
      "yahooStationId": "25850",
      "inGroupId": null,
      "outGroupId": "4271"
    },
    {
      "id": "OMM-02",
      "name": "東三国",
      "yahooStationId": "26147",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-03",
      "name": "新大阪",
      "yahooStationId": "25978",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-04",
      "name": "西中島南方",
      "yahooStationId": "26108",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-05",
      "name": "中津",
      "yahooStationId": "26085",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-06",
      "name": "梅田",
      "yahooStationId": "29089",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-07",
      "name": "淀屋橋",
      "yahooStationId": "26238",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-08",
      "name": "本町",
      "yahooStationId": "26182",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-09",
      "name": "心斎橋",
      "yahooStationId": "25981",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-10",
      "name": "なんば",
      "yahooStationId": "29090",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-11",
      "name": "大国町",
      "yahooStationId": "26039",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-12",
      "name": "動物園前",
      "yahooStationId": "26081",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-13",
      "name": "天王寺",
      "yahooStationId": "26062",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-14",
      "name": "昭和町",
      "yahooStationId": "25961",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-15",
      "name": "西田辺",
      "yahooStationId": "26106",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-16",
      "name": "長居",
      "yahooStationId": "26090",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-17",
      "name": "あびこ",
      "yahooStationId": "25806",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-18",
      "name": "北花田",
      "yahooStationId": "25916",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-19",
      "name": "新金岡",
      "yahooStationId": "25979",
      "inGroupId": "4270",
      "outGroupId": "4271"
    },
    {
      "id": "OMM-20",
      "name": "なかもず",
      "yahooStationId": "26088",
      "inGroupId": "4270",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 10,
  "baseSectionSeconds": {
    "1": 212,
    "2": 106,
    "3": 107,
    "4": 190,
    "5": 106,
    "6": 144,
    "7": 120,
    "8": 112,
    "9": 121,
    "10": 131,
    "11": 119,
    "12": 130,
    "13": 162,
    "14": 148,
    "15": 140,
    "16": 149,
    "17": 204,
    "18": 170,
    "19": 176
  }
};
