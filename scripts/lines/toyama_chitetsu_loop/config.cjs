// 富山地方鉄道富山都心線（環状線） Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "toyama_chitetsu_loop",
  "name": "富山地方鉄道富山都心線（環状線）",
  "stationsFilePath": "src/data/lines/toyama_chitetsu_loop/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/toyama_chitetsu_loop/stationTimetables.json",
    "globalTimetable": "src/data/lines/toyama_chitetsu_loop/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TCLP-01",
      "name": "富山駅",
      "yahooStationId": "24722",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "TCLP-02",
      "name": "新富町",
      "yahooStationId": "24688",
      "inGroupId": "7420",
      "outGroupId": null
    },
    {
      "id": "TCLP-03",
      "name": "県庁前",
      "yahooStationId": "24669",
      "inGroupId": "7420",
      "outGroupId": null
    },
    {
      "id": "TCLP-04",
      "name": "丸の内",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "TCLP-05",
      "name": "国際会議場前",
      "yahooStationId": "29674",
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "TCLP-06",
      "name": "大手モール",
      "yahooStationId": "29675",
      "inGroupId": null,
      "outGroupId": "7441"
    },
    {
      "id": "TCLP-07",
      "name": "グランドプラザ前",
      "yahooStationId": "29676",
      "inGroupId": null,
      "outGroupId": "7441"
    },
    {
      "id": "TCLP-08",
      "name": "西町",
      "yahooStationId": "24735",
      "inGroupId": "7420",
      "outGroupId": null
    },
    {
      "id": "TCLP-09",
      "name": "荒町",
      "yahooStationId": "24618",
      "inGroupId": "7420",
      "outGroupId": null
    },
    {
      "id": "TCLP-10",
      "name": "桜橋",
      "yahooStationId": "24677",
      "inGroupId": "7420",
      "outGroupId": null
    },
    {
      "id": "TCLP-11",
      "name": "電気ビル前",
      "yahooStationId": "24712",
      "inGroupId": "7420",
      "outGroupId": null
    },
    {
      "id": "TCLP-12",
      "name": "地鉄ビル前",
      "yahooStationId": "24709",
      "inGroupId": "7420",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local",
    "環状": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 1,
  "baseSectionSeconds": {
    "1": 93,
    "2": 100,
    "3": 97,
    "4": 73,
    "5": 69,
    "6": 66,
    "7": 64,
    "8": 72,
    "9": 101,
    "10": 73,
    "11": 66
  }
};
