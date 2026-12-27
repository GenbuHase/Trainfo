// 名古屋市営地下鉄桜通線 Yahoo! 路線情報スクレイパー設定（自動生成）
module.exports = {
  "lineId": "nagoya_sakuradori",
  "name": "名古屋市営地下鉄桜通線",
  "stationsFilePath": "src/data/lines/nagoya_sakuradori/stations.ts",
  "outputPaths": {
    "stationTimetables": "src/data/lines/nagoya_sakuradori/stationTimetables.json",
    "globalTimetable": "src/data/lines/nagoya_sakuradori/globalTimetable.json"
  },
  "stations": [
    {
      "id": "NGS-01",
      "name": "太閤通",
      "yahooStationId": "25071",
      "inGroupId": null,
      "outGroupId": "5421"
    },
    {
      "id": "NGS-02",
      "name": "名古屋",
      "yahooStationId": "25077",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-03",
      "name": "国際センター",
      "yahooStationId": "24930",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-04",
      "name": "丸の内",
      "yahooStationId": null,
      "inGroupId": null,
      "outGroupId": null
    },
    {
      "id": "NGS-05",
      "name": "久屋大通",
      "yahooStationId": "25123",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-06",
      "name": "高岳",
      "yahooStationId": "25014",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-07",
      "name": "車道",
      "yahooStationId": "24916",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-08",
      "name": "今池",
      "yahooStationId": "24816",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-09",
      "name": "吹上",
      "yahooStationId": "25135",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-10",
      "name": "御器所",
      "yahooStationId": "24941",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-11",
      "name": "桜山",
      "yahooStationId": "24951",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-12",
      "name": "瑞穂区役所",
      "yahooStationId": "25200",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-13",
      "name": "瑞穂運動場西",
      "yahooStationId": "25199",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-14",
      "name": "新瑞橋",
      "yahooStationId": "24800",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-15",
      "name": "桜本町",
      "yahooStationId": "24949",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-16",
      "name": "鶴里",
      "yahooStationId": "25041",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-17",
      "name": "野並",
      "yahooStationId": "25100",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-18",
      "name": "鳴子北",
      "yahooStationId": "29691",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-19",
      "name": "相生山",
      "yahooStationId": "29692",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-20",
      "name": "神沢",
      "yahooStationId": "29693",
      "inGroupId": "5420",
      "outGroupId": "5421"
    },
    {
      "id": "NGS-21",
      "name": "徳重",
      "yahooStationId": "29694",
      "inGroupId": "5420",
      "outGroupId": null
    }
  ],
  "stationNameAliases": {},
  "trainTypeMap": {
    "普通": "local",
    "各駅停車": "local"
  },
  "defaultTrainType": "local",
  "defaultCars": 5,
  "baseSectionSeconds": {
    "1": 130,
    "2": 69,
    "3": 90,
    "4": 119,
    "5": 102,
    "6": 128,
    "7": 106,
    "8": 138,
    "9": 130,
    "10": 120,
    "11": 110,
    "12": 107,
    "13": 102,
    "14": 114,
    "15": 100,
    "16": 125,
    "17": 113,
    "18": 123,
    "19": 141,
    "20": 106
  }
};
