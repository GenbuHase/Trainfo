// 富山地方鉄道富山軌道線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "toyama_chitetsu_tram",
  "name": "富山地方鉄道富山軌道線",
  "stationsFilePath": "src/data/lines/toyama_chitetsu_tram/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/toyama_chitetsu_tram/stationTimetables.json",
    "globalTimetable": "src/data/lines/toyama_chitetsu_tram/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TCTR-01",
      "name": "南富山駅前",
      "yahooStationId": "24773",
      "inGroupId": null,
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-02",
      "name": "大町",
      "yahooStationId": "24648",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-03",
      "name": "堀川小泉",
      "yahooStationId": "24767",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-04",
      "name": "小泉町",
      "yahooStationId": "24670",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-05",
      "name": "西中野",
      "yahooStationId": "24737",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-06",
      "name": "広貫堂前",
      "yahooStationId": "24671",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-07",
      "name": "上本町",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "TCTR-08",
      "name": "西町",
      "yahooStationId": "24735",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-09",
      "name": "荒町",
      "yahooStationId": "24618",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-10",
      "name": "桜橋",
      "yahooStationId": "24677",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-11",
      "name": "電気ビル前",
      "yahooStationId": "24712",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-12",
      "name": "地鉄ビル前",
      "yahooStationId": "24709",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-13",
      "name": "富山駅",
      "yahooStationId": "24722",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-14",
      "name": "新富町",
      "yahooStationId": "24688",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-15",
      "name": "県庁前",
      "yahooStationId": "24669",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-16",
      "name": "丸の内",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "TCTR-17",
      "name": "諏訪川原",
      "yahooStationId": "24697",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-18",
      "name": "安野屋",
      "yahooStationId": "24775",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-19",
      "name": "トヨタモビリティ富山Gスクエア五福前",
      "yahooStationId": "24689",
      "inGroupId": "7420",
      "outGroupId": "7421"
    },
    {
      "id": "TCTR-20",
      "name": "富山大学前",
      "yahooStationId": "24703",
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
    "1": 69,
    "2": 84,
    "3": 79,
    "4": 76,
    "5": 76,
    "6": 81,
    "7": 80,
    "8": 80,
    "9": 94,
    "10": 68,
    "11": 62,
    "12": 102,
    "13": 86,
    "14": 92,
    "15": 90,
    "16": 65,
    "17": 59,
    "18": 196,
    "19": 105
  }
};
