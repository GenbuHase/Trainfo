// 富山地方鉄道富山港線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "toyama_chitetsu_toyamako",
  "name": "富山地方鉄道富山港線",
  "stationsFilePath": "src/data/lines/toyama_chitetsu_toyamako/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/toyama_chitetsu_toyamako/stationTimetables.json",
    "globalTimetable": "src/data/lines/toyama_chitetsu_toyamako/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TCP-01",
      "name": "富山駅",
      "yahooStationId": "29751",
      "inGroupId": null,
      "outGroupId": "8181"
    },
    {
      "id": "TCP-02",
      "name": "オークスカナルパークホテル富山前",
      "yahooStationId": "29850",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-03",
      "name": "インテック本社前",
      "yahooStationId": "29568",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-04",
      "name": "龍谷富山高校前",
      "yahooStationId": "29851",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-05",
      "name": "奥田中学校前",
      "yahooStationId": "29569",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-06",
      "name": "下奥井",
      "yahooStationId": "24687",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-07",
      "name": "粟島",
      "yahooStationId": "29570",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-08",
      "name": "越中中島",
      "yahooStationId": "24637",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-09",
      "name": "城川原",
      "yahooStationId": "24695",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-10",
      "name": "犬島新町",
      "yahooStationId": "29571",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-11",
      "name": "蓮町",
      "yahooStationId": "24745",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-12",
      "name": "萩浦小学校前",
      "yahooStationId": "24647",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-13",
      "name": "東岩瀬",
      "yahooStationId": "24751",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-14",
      "name": "競輪場前",
      "yahooStationId": "29279",
      "inGroupId": "8180",
      "outGroupId": "8181"
    },
    {
      "id": "TCP-15",
      "name": "岩瀬浜",
      "yahooStationId": "24625",
      "inGroupId": "8180",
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
    "1": 60,
    "2": 47,
    "3": 63,
    "4": 69,
    "5": 146,
    "6": 129,
    "7": 71,
    "8": 150,
    "9": 84,
    "10": 127,
    "11": 109,
    "12": 92,
    "13": 104,
    "14": 83
  }
};
