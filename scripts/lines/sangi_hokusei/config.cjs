// 三岐鉄道北勢線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "sangi_hokusei",
  "name": "三岐鉄道北勢線",
  "stationsFilePath": "src/data/lines/sangi_hokusei/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/sangi_hokusei/stationTimetables.json",
    "globalTimetable": "src/data/lines/sangi_hokusei/globalTimetable.json"
  },
  "stations": [
    {
      "id": "SGH-01",
      "name": "西桑名",
      "yahooStationId": "25420",
      "inGroupId": null,
      "outGroupId": "5461"
    },
    {
      "id": "SGH-02",
      "name": "馬道",
      "yahooStationId": "25299",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-03",
      "name": "西別所",
      "yahooStationId": "25424",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-04",
      "name": "蓮花寺",
      "yahooStationId": "25468",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-05",
      "name": "在良",
      "yahooStationId": "25259",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-06",
      "name": "星川",
      "yahooStationId": "25356",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-07",
      "name": "七和",
      "yahooStationId": "25413",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-08",
      "name": "穴太",
      "yahooStationId": "25257",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-09",
      "name": "東員",
      "yahooStationId": "29535",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-10",
      "name": "大泉",
      "yahooStationId": "29490",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-11",
      "name": "楚原",
      "yahooStationId": "25380",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-12",
      "name": "麻生田",
      "yahooStationId": "25305",
      "inGroupId": "5460",
      "outGroupId": "5461"
    },
    {
      "id": "SGH-13",
      "name": "阿下喜",
      "yahooStationId": "25249",
      "inGroupId": "5460",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 4,
  "baseSectionSeconds": {
    "1": 121,
    "2": 132,
    "3": 165,
    "4": 94,
    "5": 166,
    "6": 173,
    "7": 135,
    "8": 206,
    "9": 291,
    "10": 229,
    "11": 383,
    "12": 240
  }
};
