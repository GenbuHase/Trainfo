// 京都市営地下鉄東西線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "kyoto_tozai",
  "name": "京都市営地下鉄東西線",
  "stationsFilePath": "src/data/lines/kyoto_tozai/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/kyoto_tozai/stationTimetables.json",
    "globalTimetable": "src/data/lines/kyoto_tozai/globalTimetable.json"
  },
  "stations": [
    {
      "id": "KYT-01",
      "name": "六地蔵",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "KYT-02",
      "name": "石田",
      "yahooStationId": "29507",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-03",
      "name": "醍醐",
      "yahooStationId": "29209",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-04",
      "name": "小野",
      "yahooStationId": "29208",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-05",
      "name": "椥辻",
      "yahooStationId": "29207",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-06",
      "name": "東野",
      "yahooStationId": "29206",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-07",
      "name": "山科",
      "yahooStationId": "25786",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-08",
      "name": "御陵",
      "yahooStationId": "25769",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-09",
      "name": "蹴上",
      "yahooStationId": "25660",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-10",
      "name": "東山",
      "yahooStationId": "29205",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-11",
      "name": "三条京阪",
      "yahooStationId": "29204",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-12",
      "name": "京都市役所前",
      "yahooStationId": "29203",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-13",
      "name": "烏丸御池",
      "yahooStationId": "25607",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-14",
      "name": "二条城前",
      "yahooStationId": "29202",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-15",
      "name": "二条",
      "yahooStationId": "25740",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-16",
      "name": "西大路御池",
      "yahooStationId": "29598",
      "inGroupId": "5570",
      "outGroupId": "5571"
    },
    {
      "id": "KYT-17",
      "name": "太秦天神川",
      "yahooStationId": "29599",
      "inGroupId": "5570",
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
    "1": 128,
    "2": 154,
    "3": 141,
    "4": 156,
    "5": 130,
    "6": 130,
    "7": 170,
    "8": 198,
    "9": 117,
    "10": 88,
    "11": 75,
    "12": 104,
    "13": 106,
    "14": 109,
    "15": 120,
    "16": 170
  }
};
