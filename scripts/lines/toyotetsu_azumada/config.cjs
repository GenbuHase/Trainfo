// 豊橋鉄道東田本線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "toyotetsu_azumada",
  "name": "豊橋鉄道東田本線",
  "stationsFilePath": "src/data/lines/toyotetsu_azumada/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/toyotetsu_azumada/stationTimetables.json",
    "globalTimetable": "src/data/lines/toyotetsu_azumada/globalTimetable.json"
  },
  "stations": [
    {
      "id": "TTE-01",
      "name": "駅前",
      "yahooStationId": "24835",
      "inGroupId": null,
      "outGroupId": "5341"
    },
    {
      "id": "TTE-02",
      "name": "駅前大通",
      "yahooStationId": "29546",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-03",
      "name": "新川",
      "yahooStationId": "24980",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-04",
      "name": "札木",
      "yahooStationId": "25147",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-05",
      "name": "市役所前",
      "yahooStationId": "24975",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-06",
      "name": "豊橋公園前",
      "yahooStationId": "25012",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-07",
      "name": "東八町",
      "yahooStationId": "25118",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-08",
      "name": "前畑",
      "yahooStationId": "25164",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-09",
      "name": "東田坂上",
      "yahooStationId": "24797",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-10",
      "name": "東田",
      "yahooStationId": "24796",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-11",
      "name": "競輪場前",
      "yahooStationId": "24920",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-12",
      "name": "井原",
      "yahooStationId": "24815",
      "inGroupId": "5340",
      "outGroupId": "5341"
    },
    {
      "id": "TTE-13",
      "name": "赤岩口",
      "yahooStationId": "24786",
      "inGroupId": "5340",
      "outGroupId": null
    },
    {
      "id": "TTE-14",
      "name": "運動公園前",
      "yahooStationId": "24832",
      "inGroupId": "5350",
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
    "1": 80,
    "2": 94,
    "3": 92,
    "4": 81,
    "5": 63,
    "6": 130,
    "7": 95,
    "8": 98,
    "9": 111,
    "10": 97,
    "11": 117,
    "12": 162,
    "13": 191
  }
};
